"use client";

import { motion } from "motion/react";

export default function Dashboard5Page() {
  const strokeColor = "#E8F3EC";
  const mutedStroke = "#BFD8CC";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#123C2F",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "48px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: "center" }}
          >
            <h1
              style={{
                fontSize: "48px",
                lineHeight: "56px",
                fontWeight: 600,
                color: "#F1F7F3",
                margin: 0,
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Premium Architecture
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: "24px",
                color: "#9FB7AD",
                marginTop: "16px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Detailed isometric visualization
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -6, 0] }}
            transition={{
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.8 },
            }}
            whileHover={{ scale: 1.01 }}
            style={{
              width: "100%",
              maxWidth: "1050px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
              background: "#0F3328",
              overflow: "hidden",
            }}
          >
            <svg
              viewBox="0 0 1050 700"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            >
              {/* Base / plot */}
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.1, ease: "easeInOut" }}
                d="M 525 600 L 525 610 L 784.8 460 L 525 310 M 525 600 L 265.2 450 L 265.2 460 M 525 670 L 871.4 470 L 525 270 L 178.6 470 L 525 670"
                stroke={mutedStroke}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0.6 }}
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
                d="M 680.9 460 L 663.6 470 M 706.9 445 L 689.5 455 M 732.8 430 L 715.5 440 M 758.8 415 L 741.5 425 M 369.1 460 L 386.4 470 M 343.1 445 L 360.5 455 M 317.2 430 L 334.5 440 M 291.2 415 L 308.5 425"
                stroke={mutedStroke}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0.4 }}
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
                d="M 594.3 480 L 637.6 505 L 633.3 507.5 L 590 482.5 Z M 568.3 495 L 611.6 520 L 607.3 522.5 L 564 497.5 Z M 542.3 510 L 585.6 535 L 581.3 537.5 L 538 512.5 Z M 455.7 480 L 412.4 505 L 416.7 507.5 L 460 482.5 Z M 481.7 495 L 438.4 520 L 442.7 522.5 L 486 497.5 Z M 507.7 510 L 464.4 535 L 468.7 537.5 L 512 512.5 Z"
                stroke={mutedStroke}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0.4 }}
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                d="M 594.3 468 L 594.3 456 M 559.6 488 L 559.6 476 M 525 508 L 525 496 M 455.7 468 L 455.7 456 M 490.4 488 L 490.4 476 M 654.9 503 L 654.9 491 M 395.1 503 L 395.1 491"
                stroke={strokeColor}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 1 }}
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                d="M 594.3 468 L 597.7 470 L 594.3 472 L 590.8 470 Z M 559.6 488 L 563.1 490 L 559.6 492 L 556.2 490 Z M 525 508 L 528.5 510 L 525 512 L 521.5 510 Z M 455.7 468 L 459.2 470 L 455.7 472 L 452.3 470 Z M 490.4 488 L 493.8 490 L 490.4 492 L 486.9 490 Z M 654.9 503 L 658.4 505 L 654.9 507 L 651.4 505 Z M 395.1 503 L 398.6 505 L 395.1 507 L 391.6 505 Z"
                stroke={strokeColor}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 1 }}
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.7, ease: "easeInOut" }}
                d="M 525 580 L 525 500 M 672.2 495 L 672.2 415 M 377.8 495 L 377.8 415"
                stroke={strokeColor}
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 1 }}
              />

              {/* Whole building grouped so we can scale center block only */}
              <g>
                {/* Side columns (unchanged) */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                >
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 0.7,
                      ease: "easeInOut",
                    }}
                    d="M 672.2 490 L 680.9 495 L 672.2 500 L 663.6 495 Z M 672.2 482 L 677.4 485 L 672.2 488 L 667 485 Z M 672.2 402 L 686.1 410 L 672.2 418 L 658.4 410 Z M 672.2 411 L 679.2 415 L 672.2 419 L 665.3 415 Z M 672.2 398 L 675.7 400 L 672.2 402 L 668.8 400 Z M 377.8 490 L 386.4 495 L 377.8 500 L 369.1 495 Z M 377.8 482 L 383 485 L 377.8 488 L 372.6 485 Z M 377.8 402 L 391.6 410 L 377.8 418 L 363.9 410 Z M 377.8 411 L 384.7 415 L 377.8 419 L 370.8 415 Z M 377.8 398 L 381.2 400 L 377.8 402 L 374.3 400 Z"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 0.8,
                      ease: "easeInOut",
                    }}
                    d="M 381.2 480 L 477.4 535.5 L 538 535.5 L 651.4 470 M 381.2 476 L 477.4 531.5 L 538 531.5 L 651.4 466 M 651.4 470 L 651.4 466 M 543.2 532.5 L 543.2 528.5 M 472.2 532.5 L 472.2 528.5 M 381.2 480 L 381.2 476 M 381.2 400 L 477.4 455.5 L 538 455.5 L 651.4 390 M 381.2 396 L 477.4 451.5 L 538 451.5 L 651.4 386 M 651.4 390 L 651.4 386 M 543.2 452.5 L 543.2 448.5 M 472.2 452.5 L 472.2 448.5 M 381.2 400 L 381.2 396 M 381.2 320 L 477.4 375.5 L 538 375.5 L 651.4 310 M 381.2 316 L 477.4 371.5 L 538 371.5 L 651.4 306 M 651.4 310 L 651.4 306 M 543.2 372.5 L 543.2 368.5 M 472.2 372.5 L 472.2 368.5 M 381.2 320 L 381.2 316 M 381.2 240 L 477.4 295.5 L 538 295.5 L 651.4 230 M 651.4 230 L 651.4 226 M 543.2 292.5 L 543.2 288.5 M 472.2 292.5 L 472.2 288.5 M 381.2 240 L 381.2 236"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 0.9,
                      ease: "easeInOut",
                    }}
                    d="M 646.2 470 L 646.2 230 M 386.4 480 L 386.4 240"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>

                {/* Center block – slightly wider via scaleX, with duplicated ground floor to first floor */}
                <motion.g
                  initial={{ scaleX: 1, opacity: 0 }}
                  animate={{ scaleX: 1.08, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
                  style={{ transformOrigin: "525px 360px" }}
                >
                  {/* Vertical core */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 0.9,
                      ease: "easeInOut",
                    }}
                    d="M 538 532.5 L 538 292.5 M 477.4 532.5 L 477.4 292.5"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Windows / doors – ground + first floor are the same */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1,
                      ease: "easeInOut",
                    }}
                    d="
                      M 538 522.5 L 547.5 520 L 547.5 512 L 538 514.5
                      M 538 522.5 L 528.5 520 L 528.5 512 L 538 514.5
                      M 477.4 522.5 L 481.7 528 L 481.7 520 L 477.4 514.5
                      M 477.4 522.5 L 481.7 517 L 481.7 509 L 477.4 514.5

                      M 538 462.5 L 547.5 460 L 547.5 452 L 538 454.5
                      M 538 462.5 L 528.5 460 L 528.5 452 L 538 454.5
                      M 477.4 462.5 L 481.7 468 L 481.7 460 L 477.4 454.5
                      M 477.4 462.5 L 481.7 457 L 481.7 449 L 477.4 454.5

                      /* first floor – copy of ground windows */
                      M 538 402.5 L 547.5 400 L 547.5 392 L 538 394.5
                      M 538 402.5 L 528.5 400 L 528.5 392 L 538 394.5
                      M 477.4 402.5 L 481.7 408 L 481.7 400 L 477.4 394.5
                      M 477.4 402.5 L 481.7 397 L 481.7 389 L 477.4 394.5

                      M 538 342.5 L 547.5 340 L 547.5 332 L 538 334.5
                      M 538 342.5 L 528.5 340 L 528.5 332 L 538 334.5
                      M 477.4 342.5 L 481.7 348 L 481.7 340 L 477.4 334.5
                      M 477.4 342.5 L 481.7 337 L 481.7 329 L 477.4 334.5
                    "
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Central door + stacked middle window (already mirrored) */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.4,
                      ease: "easeInOut",
                    }}
                    d="
                      M 524.1 437.5 L 503.3 437.5 L 503.3 402.5 L 524.1 402.5 Z
                      M 522.4 435.5 L 505.1 435.5 L 505.1 404.5 L 522.4 404.5 Z

                      M 524.1 357.5 L 503.3 357.5 L 503.3 322.5 L 524.1 322.5 Z
                      M 522.4 355.5 L 505.1 355.5 L 505.1 324.5 L 522.4 324.5 Z
                    "
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Center columns / façade details – ground + first floor */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.2,
                      ease: "easeInOut",
                    }}
                    d="
                      M 418.9 401.8 L 418.9 360.8
                      M 409.8 376 L 428 386.5
                      M 470.9 431.8 L 470.9 390.8
                      M 461.8 406 L 480 416.5

                      M 418.9 321.8 L 418.9 280.8
                      M 409.8 296 L 428 306.5
                      M 470.9 351.8 L 470.9 310.8
                      M 461.8 326 L 480 336.5

                      M 613.8 391.8 L 613.8 350.8
                      M 622.9 366 L 604.7 376.5
                      M 557.5 424.3 L 557.5 383.3
                      M 566.6 398.5 L 548.4 409
                    "
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.2,
                      ease: "easeInOut",
                    }}
                    d="
                      M 408.1 397.5 L 429.7 410 L 429.7 365 L 408.1 352.5 Z
                      M 409.8 396.5 L 428 407 L 428 366 L 409.8 355.5 Z

                      M 460 427.5 L 481.7 440 L 481.7 395 L 460 382.5 Z
                      M 461.8 426.5 L 480 437 L 480 396 L 461.8 385.5 Z

                      M 408.1 317.5 L 429.7 330 L 429.7 285 L 408.1 272.5 Z
                      M 409.8 316.5 L 428 327 L 428 286 L 409.8 275.5 Z

                      M 460 347.5 L 481.7 360 L 481.7 315 L 460 302.5 Z
                      M 461.8 346.5 L 480 357 L 480 316 L 461.8 305.5 Z

                      M 624.6 387.5 L 602.9 400 L 602.9 355 L 624.6 342.5 Z
                      M 622.9 386.5 L 604.7 397 L 604.7 356 L 622.9 345.5 Z

                      M 568.3 420 L 546.7 432.5 L 546.7 387.5 L 568.3 375 Z
                      M 566.6 419 L 548.4 429.5 L 548.4 388.5 L 566.6 378 Z
                    "
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Central circular detail */}
                  {/*}  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.4,
                      ease: "easeInOut",
                    }}
                    d="M 521.5 340 L 517.5 334.3 M 517.5 334.3 L 507.7 332 M 507.7 332 L 497.9 334.3 M 497.9 334.3 L 493.8 340 M 493.8 340 L 497.9 345.7 M 497.9 345.7 L 507.7 348 M 507.7 348 L 517.5 345.7 M 517.5 345.7 L 521.5 340 M 493.8 340 L 521.5 340 M 507.7 348 L 507.7 332"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Porch / balconies */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.6,
                      ease: "easeInOut",
                    }}
                    d="M 395.1 450 L 373.4 477.5 M 421.1 465 L 399.4 492.5 M 438.4 475 L 416.7 502.5"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.6,
                      ease: "easeInOut",
                    }}
                    d="
                      M 577 510 L 551 525 L 551 485 L 564 467.5 L 577 470 Z
                      M 580.4 510 L 589.1 515 L 589.1 519 L 580.4 514 Z
                      M 395.1 450 L 438.4 475 L 416.7 502.5 L 373.4 477.5 Z
                      M 399.4 487.5 L 434.1 507.5 L 434.1 482.5 L 399.4 462.5 Z
                    "
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Small roof light and roof plate */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.7,
                      ease: "easeInOut",
                    }}
                    d="M 585.6 535 L 585.6 475 M 584.8 535.5 L 584.8 475.5 M 609.9 479 L 587.4 492 L 587.4 481 L 609.9 490"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.7,
                      ease: "easeInOut",
                    }}
                    d="M 611.6 480 L 585.6 495 L 585.6 480 L 611.6 465 Z"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Roof and cap */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.8,
                      ease: "easeInOut",
                    }}
                    d="M 525 165 L 637.6 230 L 538 287.5 L 477.4 287.5 L 395.1 240 L 525 165"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      delay: 1.8,
                      ease: "easeInOut",
                    }}
                    d="M 525 180 L 542.3 190 L 525 200 L 507.7 190 Z M 525 180 L 542.3 190 L 542.3 180 L 525 170 Z M 542.3 190 L 525 200 L 525 190 L 542.3 180 Z M 525 170 L 542.3 180 L 525 190 L 507.7 180 Z"
                    stroke={strokeColor}
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>
              </g>
            </svg>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
