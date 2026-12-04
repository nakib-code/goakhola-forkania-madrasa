import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  checkProxyRateLimit,
  hasEnvAdminCredentials,
  hasLandingSetupToken,
  validateBackendApiUrl,
  verifyLandingSetupToken,
} from "../connection";

const savedEnv = { ...process.env };
const mutableEnv = process.env as Record<string, string | undefined>;

afterEach(() => {
  for (const key of [
    "NODE_ENV",
    "ALLOWED_BACKEND_ORIGINS",
    "LANDING_ADMIN_EMAIL",
    "LANDING_ADMIN_PASSWORD",
    "LANDING_SETUP_TOKEN",
  ]) {
    if (savedEnv[key] === undefined) {
      delete mutableEnv[key];
    } else {
      mutableEnv[key] = savedEnv[key];
    }
  }
});

describe("CRIT-11: Landing Pairing Bootstrap Auth & Origin Allowlist", () => {
  it("detects env admin credentials and timing-safe setup token", () => {
    delete process.env.LANDING_ADMIN_EMAIL;
    delete process.env.LANDING_ADMIN_PASSWORD;
    delete process.env.LANDING_SETUP_TOKEN;

    assert.equal(hasEnvAdminCredentials(), false);
    assert.equal(hasLandingSetupToken(), false);
    assert.equal(verifyLandingSetupToken("anything"), false);

    process.env.LANDING_ADMIN_EMAIL = "admin@school.edu";
    process.env.LANDING_ADMIN_PASSWORD = "StrongPassword!1";
    assert.equal(hasEnvAdminCredentials(), true);

    process.env.LANDING_SETUP_TOKEN = "bootstrap-secret-token-123";
    assert.equal(hasLandingSetupToken(), true);
    assert.equal(verifyLandingSetupToken("bootstrap-secret-token-123"), true);
    assert.equal(verifyLandingSetupToken("wrong-token"), false);
  });

  it("enforces ALLOWED_BACKEND_ORIGINS allowlist when configured", async () => {
    mutableEnv.NODE_ENV = "production";
    mutableEnv.ALLOWED_BACKEND_ORIGINS = "https://api.intizamo.com";

    const rejected = await validateBackendApiUrl("https://evil.example.com/api/v1");
    assert.equal(rejected.ok, false);
    if (!rejected.ok) {
      assert.match(rejected.message, /allowed backend origins/i);
    }

    const httpRejected = await validateBackendApiUrl("http://api.intizamo.com/api/v1");
    assert.equal(httpRejected.ok, false);
  });

  it("enforces rate limits via checkProxyRateLimit", () => {
    const req = new Request("https://school.example.com/api/admin/connection", {
      headers: { "x-real-ip": "203.0.113.55" },
    });
    const r1 = checkProxyRateLimit(req, {
      keyPrefix: "test-crit-11",
      windowMs: 60_000,
      max: 2,
    });
    const r2 = checkProxyRateLimit(req, {
      keyPrefix: "test-crit-11",
      windowMs: 60_000,
      max: 2,
    });
    const r3 = checkProxyRateLimit(req, {
      keyPrefix: "test-crit-11",
      windowMs: 60_000,
      max: 2,
    });

    assert.equal(r1.allowed, true);
    assert.equal(r2.allowed, true);
    assert.equal(r3.allowed, false);
  });
});
