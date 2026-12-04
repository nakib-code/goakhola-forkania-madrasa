import assert from "node:assert/strict";
import dns from "node:dns/promises";
import fs from "node:fs";
import Module from "node:module";
import { afterEach, before, describe, it } from "node:test";

// Controllable cookie store & revalidatePath spy for direct Next.js App Router handler tests
const testCookies = new Map<string, string>();
let revalidateCalls = 0;

interface CjsModuleInternals {
  _load?: (
    request: string,
    parent: unknown,
    isMain: boolean,
  ) => unknown;
}

const moduleInternals = Module as unknown as CjsModuleInternals;
const origLoad = moduleInternals._load;

type RouteModule = typeof import("../route");
let GET!: RouteModule["GET"];
let POST!: RouteModule["POST"];

before(async () => {
  if (typeof origLoad === "function") {
    moduleInternals._load = function patchedLoad(
      request: string,
      parent: unknown,
      isMain: boolean,
    ) {
      if (request === "next/headers") {
        return {
          cookies: async () => ({
            get(name: string) {
              const value = testCookies.get(name);
              return value === undefined ? undefined : { name, value };
            },
          }),
        };
      }
      if (request === "next/cache") {
        return {
          revalidatePath: () => {
            revalidateCalls += 1;
          },
        };
      }
      return origLoad.call(this, request, parent, isMain);
    };
  }

  const mod = await import("../route");
  GET = mod.GET;
  POST = mod.POST;
});

const savedEnv = { ...process.env };
const mutableEnv = process.env as Record<string, string | undefined>;
const origFetch = globalThis.fetch;
const origDnsLookup = dns.lookup;
const origMkdirSync = fs.mkdirSync;
const origWriteFileSync = fs.writeFileSync;

const ENV_KEYS = [
  "NODE_ENV",
  "ALLOWED_BACKEND_ORIGINS",
  "LANDING_ADMIN_EMAIL",
  "LANDING_ADMIN_PASSWORD",
  "LANDING_SETUP_TOKEN",
  "LANDING_SESSION_SECRET",
  "BACKEND_API_URL",
  "NEXT_PUBLIC_API_URL",
  "SCHOOL_ID",
  "NEXT_PUBLIC_SCHOOL_ID",
  "WEBSITE_CONNECTION_KEY",
];

let ipCounter = 10;
const nextTestIp = () => {
  ipCounter += 1;
  return `198.51.100.${ipCounter}`;
};

const makeRequest = (
  method: "GET" | "POST",
  options: {
    ip?: string;
    body?: Record<string, unknown>;
    headers?: Record<string, string>;
  } = {},
) => {
  const headers = new Headers(options.headers);
  headers.set("x-real-ip", options.ip ?? nextTestIp());
  if (method === "POST") {
    headers.set("content-type", "application/json");
  }
  return new Request("https://school.example.com/api/admin/connection", {
    method,
    headers,
    ...(method === "POST" ? { body: JSON.stringify(options.body ?? {}) } : {}),
  });
};

afterEach(() => {
  testCookies.clear();
  revalidateCalls = 0;
  globalThis.fetch = origFetch;
  (dns as unknown as { lookup: unknown }).lookup = origDnsLookup;
  (fs as unknown as { mkdirSync: unknown }).mkdirSync = origMkdirSync;
  (fs as unknown as { writeFileSync: unknown }).writeFileSync =
    origWriteFileSync;

  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) {
      delete mutableEnv[key];
    } else {
      mutableEnv[key] = savedEnv[key];
    }
  }
});

describe("PRIORITY 3 — CRIT-11: Direct Route-Handler Tests for /api/admin/connection (GET & POST)", () => {
  it("1 & 10. Unpaired production instance without env credentials or setup token -> GET hides setup (setupEnabled: false) and POST fails closed with 503", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    delete mutableEnv.LANDING_SETUP_TOKEN;
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.NEXT_PUBLIC_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.NEXT_PUBLIC_SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;

    const getRes = await GET(makeRequest("GET"));
    assert.equal(getRes.status, 200);
    assert.equal(getRes.headers.get("set-cookie"), null);
    const getBody = (await getRes.json()) as {
      success: boolean;
      data: Record<string, unknown>;
    };
    assert.equal(getBody.success, true);
    assert.equal(getBody.data.authenticated, false);
    assert.equal(getBody.data.setupEnabled, false);
    assert.equal(getBody.data.requiresLogin, false);
    assert.equal(getBody.data.requiresSetupToken, false);
    assert.equal("paired" in getBody.data, false);

    const postRes = await POST(
      makeRequest("POST", {
        body: {
          apiBaseUrl: "https://api.intizamo.com",
          schoolId: 1,
          connectionKey: "attacker-key",
        },
      }),
    );
    assert.equal(postRes.status, 503);
    assert.equal(postRes.headers.get("set-cookie"), null);
    const postBody = (await postRes.json()) as {
      success: boolean;
      message: string;
    };
    assert.equal(postBody.success, false);
    assert.match(postBody.message, /disabled in production/i);
  });

  it("2 & 5. Paired instance without authenticated admin session -> GET returns requiresLogin: true & connection: null, POST returns 401", async () => {
    mutableEnv.NODE_ENV = "production";
    mutableEnv.BACKEND_API_URL = "https://api.intizamo.com/api/v1";
    mutableEnv.SCHOOL_ID = "7";
    mutableEnv.WEBSITE_CONNECTION_KEY = "existing-secret-key-9999";

    const getRes = await GET(makeRequest("GET"));
    assert.equal(getRes.status, 200);
    assert.equal(getRes.headers.get("set-cookie"), null);
    const getBody = (await getRes.json()) as {
      data: Record<string, unknown>;
    };
    assert.equal(getBody.data.paired, true);
    assert.equal(getBody.data.authenticated, false);
    assert.equal(getBody.data.requiresLogin, true);
    assert.equal(getBody.data.setupEnabled, true);
    assert.equal(getBody.data.connection, null);

    const postRes = await POST(
      makeRequest("POST", {
        body: {
          apiBaseUrl: "https://api.intizamo.com",
          schoolId: 7,
          connectionKey: "new-key",
        },
      }),
    );
    assert.equal(postRes.status, 401);
    assert.equal(postRes.headers.get("set-cookie"), null);
    const postBody = (await postRes.json()) as { message: string };
    assert.match(postBody.message, /authentication required/i);
  });

  it("5 & 6. Unpaired GET correctly sets requiresLogin when env admin credentials exist and requiresSetupToken when setup token exists", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.NEXT_PUBLIC_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.NEXT_PUBLIC_SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;

    // Case A: Env admin credentials configured
    mutableEnv.LANDING_ADMIN_EMAIL = "admin@madrasa.edu";
    mutableEnv.LANDING_ADMIN_PASSWORD = "StrongPassword123!";
    delete mutableEnv.LANDING_SETUP_TOKEN;

    const envRes = await GET(makeRequest("GET"));
    const envJson = (await envRes.json()) as { data: Record<string, unknown> };
    assert.equal(envJson.data.setupEnabled, true);
    assert.equal(envJson.data.requiresLogin, true);
    assert.equal(envJson.data.requiresSetupToken, false);

    // Case B: Setup token configured without env admin credentials
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    mutableEnv.LANDING_SETUP_TOKEN = "valid-bootstrap-token-xyz";

    const tokenRes = await GET(makeRequest("GET"));
    const tokenJson = (await tokenRes.json()) as {
      data: Record<string, unknown>;
    };
    assert.equal(tokenJson.data.setupEnabled, true);
    assert.equal(tokenJson.data.requiresLogin, false);
    assert.equal(tokenJson.data.requiresSetupToken, true);
  });

  it("3. Invalid setup token -> POST returns 401 without minting a session cookie", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;
    mutableEnv.LANDING_SETUP_TOKEN = "correct-setup-token-777";

    const res = await POST(
      makeRequest("POST", {
        body: {
          apiBaseUrl: "https://api.intizamo.com",
          schoolId: 7,
          connectionKey: "valid-key-1234",
          setupToken: "wrong-token",
        },
      }),
    );

    assert.equal(res.status, 401);
    assert.equal(res.headers.get("set-cookie"), null);
    const body = (await res.json()) as { message: string };
    assert.match(body.message, /valid setup token is required/i);
  });

  it("9. ALLOWED_BACKEND_ORIGINS enforcement blocks disallowed origin via POST with 400", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;
    mutableEnv.LANDING_SETUP_TOKEN = "correct-setup-token-777";
    mutableEnv.ALLOWED_BACKEND_ORIGINS = "https://api.intizamo.com";

    const res = await POST(
      makeRequest("POST", {
        body: {
          apiBaseUrl: "https://attacker.evil.example/api/v1",
          schoolId: 7,
          connectionKey: "valid-key-1234",
          setupToken: "correct-setup-token-777",
        },
      }),
    );

    assert.equal(res.status, 400);
    assert.equal(res.headers.get("set-cookie"), null);
    const body = (await res.json()) as { message: string };
    assert.match(body.message, /allowed backend origins/i);
  });

  it("8. Rate limiting blocks repeated POST attempts (>20) and GET attempts (>60) with 429 and Retry-After", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    delete mutableEnv.LANDING_SETUP_TOKEN;
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;

    const postIp = "203.0.113.201";
    for (let i = 0; i < 20; i += 1) {
      const r = await POST(makeRequest("POST", { ip: postIp }));
      assert.equal(r.status, 503);
    }
    const postBlocked = await POST(makeRequest("POST", { ip: postIp }));
    assert.equal(postBlocked.status, 429);
    assert.ok(Number(postBlocked.headers.get("retry-after")) >= 1);

    const getIp = "203.0.113.202";
    for (let i = 0; i < 60; i += 1) {
      const r = await GET(makeRequest("GET", { ip: getIp }));
      assert.equal(r.status, 200);
    }
    const getBlocked = await GET(makeRequest("GET", { ip: getIp }));
    assert.equal(getBlocked.status, 429);
    assert.ok(Number(getBlocked.headers.get("retry-after")) >= 1);
  });

  it("4 & 7. Valid setup token pairs successfully via POST and NEVER mints an admin session cookie for an unauthenticated caller", async () => {
    mutableEnv.NODE_ENV = "production";
    delete mutableEnv.LANDING_ADMIN_EMAIL;
    delete mutableEnv.LANDING_ADMIN_PASSWORD;
    delete mutableEnv.BACKEND_API_URL;
    delete mutableEnv.SCHOOL_ID;
    delete mutableEnv.WEBSITE_CONNECTION_KEY;
    mutableEnv.LANDING_SETUP_TOKEN = "bootstrap-token-valid-999";
    mutableEnv.ALLOWED_BACKEND_ORIGINS = "https://api.intizamo.com";

    // Prevent disk writes during unit test while still exercising full POST pairing flow
    (fs as unknown as { mkdirSync: unknown }).mkdirSync = () => {
      throw new Error("EROFS: read-only test filesystem");
    };
    (fs as unknown as { writeFileSync: unknown }).writeFileSync = () => {
      throw new Error("EROFS: read-only test filesystem");
    };
    // Resolve public IP for allowed backend origin (avoids network DNS in sandbox)
    (dns as unknown as { lookup: unknown }).lookup = async () => [
      { address: "93.184.216.34", family: 4 },
    ];
    globalThis.fetch = (async (input: string | URL | Request) => {
      const url = String(input);
      if (url.endsWith("/public/website/verify-connection")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              connected: true,
              school: {
                id: 7,
                name: "Goakhola Forkania Madrasa",
                code: "GFM01",
                logo: null,
                phone: null,
                email: null,
                address: null,
              },
              admissionFee: 500,
              hasOnlineAdmission: true,
              paymentMethods: {
                bkashNumber: null,
                nagadNumber: null,
                rocketNumber: null,
                instruction: null,
              },
            },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response(JSON.stringify({ success: true, data: [{ id: 1 }] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }) as typeof fetch;

    const res = await POST(
      makeRequest("POST", {
        headers: { "x-landing-setup-token": "bootstrap-token-valid-999" },
        body: {
          apiBaseUrl: "https://api.intizamo.com",
          schoolId: 7,
          connectionKey: "school-connection-key-abcd",
        },
      }),
    );

    assert.equal(res.status, 200);
    // CRITICAL CRIT-11 invariant: unauthenticated setup-token pairing MUST NOT mint an admin session cookie!
    assert.equal(res.headers.get("set-cookie"), null);
    assert.equal(revalidateCalls, 1);

    const body = (await res.json()) as {
      success: boolean;
      data: {
        connection: { schoolId: number; keyPreview: string };
        live: { activeClassesCount: number };
      };
    };
    assert.equal(body.success, true);
    assert.equal(body.data.connection.schoolId, 7);
    assert.equal(body.data.connection.keyPreview, "...abcd");
    assert.equal(body.data.live.activeClassesCount, 1);

    // Subsequent unauthenticated POST on the now-paired instance must be rejected with 401
    const secondPost = await POST(
      makeRequest("POST", {
        headers: { "x-landing-setup-token": "bootstrap-token-valid-999" },
        body: {
          apiBaseUrl: "https://api.intizamo.com",
          schoolId: 7,
          connectionKey: "attacker-takeover-key",
        },
      }),
    );
    assert.equal(secondPost.status, 401);
    assert.equal(secondPost.headers.get("set-cookie"), null);
  });
});
