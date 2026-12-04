/**
 * Subtle, non-interactive Islamic botanical watermark layer featuring
 * large, edge-anchored date palm leaf (Phoenix dactylifera) silhouettes.
 *
 * Styled via CSS variables `--watermark-color` (#123C32) and
 * `--watermark-opacity` (0.03 on mobile, 0.04 on tablet/desktop).
 */
export function BotanicalWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none dark:hidden"
      style={{
        color: "var(--watermark-color)",
        opacity: "var(--watermark-opacity)",
      }}
    >
      {/* Top-Right Arching Date Palm Frond */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-24 -top-20 h-[360px] w-[360px] sm:-right-20 sm:-top-16 sm:h-[480px] sm:w-[480px] lg:-right-16 lg:-top-14 lg:h-[620px] lg:w-[620px]"
      >
        {/* Central arching rachis (stem) */}
        <path
          d="M590 12C485 78 365 178 248 312C195 373 148 438 106 508"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Upper-side delicate pinnate leaflets */}
        <path
          d="M530 52C482 28 424 18 362 24C418 36 472 52 518 68Z"
          fill="currentColor"
        />
        <path
          d="M482 86C428 58 364 48 296 58C358 70 416 86 468 104Z"
          fill="currentColor"
        />
        <path
          d="M432 126C374 96 306 88 236 102C302 112 362 128 418 144Z"
          fill="currentColor"
        />
        <path
          d="M382 170C324 140 256 134 186 152C252 160 312 174 368 190Z"
          fill="currentColor"
        />
        <path
          d="M332 218C276 190 212 186 146 208C208 214 266 226 318 238Z"
          fill="currentColor"
        />
        <path
          d="M284 270C232 246 172 244 114 268C172 272 224 282 270 290Z"
          fill="currentColor"
        />
        <path
          d="M238 326C192 306 140 308 90 332C140 334 186 340 226 346Z"
          fill="currentColor"
        />
        <path
          d="M194 384C156 370 114 374 74 396C116 396 152 400 184 402Z"
          fill="currentColor"
        />
        <path
          d="M154 442C126 432 96 438 68 456C98 456 124 456 146 456Z"
          fill="currentColor"
        />

        {/* Lower-side delicate pinnate leaflets */}
        <path
          d="M542 46C554 102 548 164 522 226C526 168 528 112 526 62Z"
          fill="currentColor"
        />
        <path
          d="M494 80C508 140 500 206 470 272C478 210 480 150 478 96Z"
          fill="currentColor"
        />
        <path
          d="M444 120C458 182 448 250 414 316C426 254 428 192 428 136Z"
          fill="currentColor"
        />
        <path
          d="M394 164C406 226 394 294 358 358C372 296 376 236 378 180Z"
          fill="currentColor"
        />
        <path
          d="M344 212C354 272 340 336 304 396C320 338 326 280 328 228Z"
          fill="currentColor"
        />
        <path
          d="M294 264C302 320 286 380 250 434C268 380 276 326 280 278Z"
          fill="currentColor"
        />
        <path
          d="M246 320C250 370 234 422 200 468C218 422 228 374 234 334Z"
          fill="currentColor"
        />
        <path
          d="M200 378C202 420 186 462 154 498C172 460 182 422 188 390Z"
          fill="currentColor"
        />
        <path
          d="M158 438C156 468 142 498 116 524C132 496 142 468 148 446Z"
          fill="currentColor"
        />
      </svg>

      {/* Bottom-Left Sweeping Date Palm Frond */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-24 -left-24 h-[340px] w-[340px] sm:-bottom-20 sm:-left-20 sm:h-[460px] sm:w-[460px] lg:-bottom-16 lg:-left-16 lg:h-[600px] lg:w-[600px]"
      >
        {/* Central arching rachis (stem) */}
        <path
          d="M12 588C114 520 232 420 348 286C400 226 446 162 488 94"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Lower-side delicate pinnate leaflets */}
        <path
          d="M72 548C120 572 178 582 240 576C184 564 130 548 84 532Z"
          fill="currentColor"
        />
        <path
          d="M120 514C174 542 238 552 306 542C244 530 186 514 134 496Z"
          fill="currentColor"
        />
        <path
          d="M170 474C228 504 296 512 366 498C300 488 240 472 184 456Z"
          fill="currentColor"
        />
        <path
          d="M220 430C278 460 346 466 416 448C350 440 290 426 234 410Z"
          fill="currentColor"
        />
        <path
          d="M270 382C326 410 390 414 456 392C394 386 336 374 284 362Z"
          fill="currentColor"
        />
        <path
          d="M318 330C370 354 430 356 488 332C430 328 378 318 332 310Z"
          fill="currentColor"
        />
        <path
          d="M364 274C410 294 462 292 512 268C462 266 416 260 376 254Z"
          fill="currentColor"
        />
        <path
          d="M408 216C446 230 488 226 528 204C486 204 450 200 418 198Z"
          fill="currentColor"
        />
        <path
          d="M448 158C476 168 506 162 534 144C504 144 478 144 456 144Z"
          fill="currentColor"
        />

        {/* Upper-side delicate pinnate leaflets */}
        <path
          d="M60 554C48 498 54 436 80 374C76 432 74 488 76 538Z"
          fill="currentColor"
        />
        <path
          d="M108 520C94 460 102 394 132 328C124 390 122 450 124 504Z"
          fill="currentColor"
        />
        <path
          d="M158 480C144 418 154 350 188 284C176 346 174 408 174 464Z"
          fill="currentColor"
        />
        <path
          d="M208 436C196 374 208 306 244 242C230 304 226 364 224 420Z"
          fill="currentColor"
        />
        <path
          d="M258 388C248 328 262 264 298 204C282 262 276 320 274 372Z"
          fill="currentColor"
        />
        <path
          d="M308 336C300 280 316 220 352 166C334 220 326 274 322 322Z"
          fill="currentColor"
        />
        <path
          d="M356 280C352 230 368 178 402 132C384 178 374 226 368 266Z"
          fill="currentColor"
        />
        <path
          d="M402 222C400 180 416 138 448 102C430 140 420 178 414 210Z"
          fill="currentColor"
        />
        <path
          d="M444 162C446 132 460 102 486 76C470 104 460 132 454 154Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
