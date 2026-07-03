"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import EmojiRain from "./sds/kk";
import FlowerBurst from "./sds/ww";

export default function Home() {
  // thresholds: after 3 clicks, show first; after 7 total clicks show second; after 17 total clicks show third
  const countOfMoves_1 = 3;
  const countOfMoves_2 = 7;
  const countOfMoves_3 = 11;
  const countOfMoves_4 = 15;
  const [moves, setMoves] = useState(0);
  const [titleStage, setTitleStage] = useState(0);
  const [position, setPosition] = useState<{ top: number | null; left: number | null }>({
    top: null,
    left: null,
  });
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [headingBounds, setHeadingBounds] = useState<DOMRect | null>(null);
  const [revealStage, setRevealStage] = useState<number | null>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const [burstPos, setBurstPos] = useState({ x: 0, y: 0 });
  const [burstTrigger, setBurstTrigger] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

      if (headingRef.current) {
        setHeadingBounds(headingRef.current.getBoundingClientRect());
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const generateSafePosition = () => {
    const BUTTON_WIDTH = 144; // px
    const BUTTON_HEIGHT = 48; // px
    const YES_BUTTON_TOP = 50; // viewport %
    const YES_BUTTON_LEFT = 50; // viewport %
    const YES_BUTTON_WIDTH_PCT = 25; // approximate % of viewport
    const YES_BUTTON_HEIGHT_PCT = 8; // approximate % of viewport

    let newPosition;
    let isValid = false;
    const attempts = 30;
    let count = 0;

    const vw = viewportSize.width || window.innerWidth;
    const vh = viewportSize.height || window.innerHeight;
    const rect = headingRef.current?.getBoundingClientRect();

    const headingTopPx = rect?.top ?? 0;
    const headingBottomPx = rect?.bottom ?? 0;
    const headingLeftPx = rect?.left ?? 0;
    const headingRightPx = rect?.right ?? vw;

    while (!isValid && count < attempts) {
      // Calculate max positions that keep button fully visible
      // When using transform: translate(-50%, -50%), the button center is at the specified position
      // So we need to ensure the button edges stay within bounds
      const maxLeftPx = vw - BUTTON_WIDTH / 2;
      const minLeftPx = BUTTON_WIDTH / 2;
      const maxTopPx = vh - BUTTON_HEIGHT / 2;
      const minTopPx = BUTTON_HEIGHT / 2;

      // Generate random position in pixels ensuring button stays fully visible
      const randomLeftPx = minLeftPx + Math.random() * (maxLeftPx - minLeftPx);
      const randomTopPx = minTopPx + Math.random() * (maxTopPx - minTopPx);

      // Convert to percentage for CSS positioning
      const randomLeft = (randomLeftPx / vw) * 100;
      const randomTop = (randomTopPx / vh) * 100;

      // Button bounds in pixels
      const buttonLeftPx = randomLeftPx - BUTTON_WIDTH / 2;
      const buttonRightPx = randomLeftPx + BUTTON_WIDTH / 2;
      const buttonTopPx = randomTopPx - BUTTON_HEIGHT / 2;
      const buttonBottomPx = randomTopPx + BUTTON_HEIGHT / 2;

      // Calculate yes button bounds in pixels
      const yesTopPx = (YES_BUTTON_TOP / 100) * vh;
      const yesLeftPx = (YES_BUTTON_LEFT / 100) * vw;
      const yesWidthPx = (YES_BUTTON_WIDTH_PCT / 100) * vw;
      const yesHeightPx = (YES_BUTTON_HEIGHT_PCT / 100) * vh;
      const yesBottomPx = yesTopPx + yesHeightPx;
      const yesRightPx = yesLeftPx + yesWidthPx;

      // Check overlap with Yes button (with buffer)
      const BUFFER = 30;
      const isOverlappingYes = !(
        buttonRightPx < yesLeftPx - BUFFER ||
        buttonLeftPx > yesRightPx + BUFFER ||
        buttonBottomPx < yesTopPx - BUFFER ||
        buttonTopPx > yesBottomPx + BUFFER
      );

      const isOverlappingHeading = !(
        buttonRightPx < headingLeftPx - BUFFER ||
        buttonLeftPx > headingRightPx + BUFFER ||
        buttonBottomPx < headingTopPx - BUFFER ||
        buttonTopPx > headingBottomPx + BUFFER
      );

      if (!isOverlappingYes && !isOverlappingHeading) {
        isValid = true;
        newPosition = {
          top: randomTop,
          left: randomLeft,
        };
      }

      count++;
    }

    // Fallback position if no valid position found
    return newPosition || { top: 75, left: 75 };
  };

  const handleNoClick = () => {
    if (moves >= countOfMoves_4) return;
    const nextMoves = moves + 1;
    setMoves(nextMoves);
    if (titleStage < 5) {
      setPosition(generateSafePosition());
    }

    // temporary reveal behavior for stages 1 and 2
    if (nextMoves === countOfMoves_1) {
      setRevealStage(1);
      setTimeout(() => setRevealStage(null), 3000);
      return;
    }

    if (nextMoves === countOfMoves_2) {
      setRevealStage(2);
      setTimeout(function () {
        setRevealStage(null);
        setTitleStage(1);
      }, 3000);
      return;
    }
    if (nextMoves === countOfMoves_3) {
      setRevealStage(3);
      setTimeout(function () {
        setRevealStage(null);
        setTitleStage(2);
      }, 4000);
      return;
    }

    if (nextMoves > countOfMoves_3 && titleStage < 6) {
      const here = titleStage + 1;
      setTitleStage(here);
      return;
    }
  };

  return (
    <>
      {(titleStage === 6 || titleStage === 7) && (
        <>
          <EmojiRain trigger={false} />
          <FlowerBurst x={burstPos.x} y={burstPos.y} trigger={burstTrigger} />
        </>
      )}
      <div
        onClick={(e) => {
          setBurstPos({
            x: e.clientX,
            y: e.clientY,
          });

          setBurstTrigger((t) => t + 1);
        }}
        className={`relative min-h-screen overflow-visible bg-linear-to-br
       ${(titleStage < 3 || titleStage === 6 || titleStage === 7) && "from-purple-950 via-violet-900 to-fuchsia-700"} ${titleStage === 3 && "from-purple-950 via-rose-900 to-fuchsia-700"}
       ${titleStage === 4 && "from-purple-900 via-rose-800 to-red-600"} ${titleStage === 5 && "from-rose-950 via-red-800 to-rose-600"}
       text-white`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.25),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.22),transparent_35%)]" />
        <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-8">
          <section className="w-full rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="text-center">
              <h1
                ref={headingRef}
                className={`text-4xl font-semibold tracking-tight 
              ${titleStage === 0 && "text-purple-100 "} ${titleStage === 1 && "text-red-600"} 
              ${titleStage === 2 && "text-violet-100/90"} 
                sm:text-5xl`}
              >
                {titleStage === 0 && <>میشه لطفا منو ببخشی؟ 🥺👈👉</>}
                {titleStage === 1 && <>ایندفه با دقت بیشتری انتخاب کن😠</>}
                {titleStage === 2 && <>من مطمئنم ایندفه گزینه درست رو انتخاب میکنی😘🥰</>}
                {titleStage === 3 && <>😡</>}
                {titleStage === 4 && <>😡😡</>}
                {titleStage === 5 && <>😡😡😡</>}
                {(titleStage === 6 || titleStage === 7) && (
                  <>هورااااااا بهت تبریک میگم تو با من آشتی کردی🎈🎉✨</>
                )}
              </h1>
            </div>

            <div className="relative mt-6 flex h-56 w-full flex-col items-center justify-start overflow-visible rounded-4xl  p-6 shadow-[inset_0_0_120px_rgba(126,34,206,0.2)] sm:mt-8">
              <button
                type="button"
                disabled={titleStage === 6 || titleStage === 7}
                onClick={() => setTitleStage(7)}
                className={`relative z-10 mt-8 rounded-full ${titleStage < 6 || titleStage === 7 ? "bg-white text-violet-900" : "bg-fuchsia-500/95 text-white"} px-8 py-4 text-base font-semibold  transition duration-300 hover:scale-105  active:scale-95 sm:text-lg`}
              >
                {titleStage < 6 || titleStage === 7 ? <>بله حتما</> : <>نه اصلا</>}
              </button>

              {(moves === 0 || moves === countOfMoves_3) && (
                <button
                  type="button"
                  disabled={titleStage === 7}
                  onClick={handleNoClick}
                  className="relative z-10 mt-3 rounded-full border border-white/20 bg-fuchsia-500/95 px-6 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_-25px_rgba(232,121,249,0.9)] transition duration-200 active:scale-95"
                >
                  نه اصلا
                </button>
              )}

              {/* Fade-in full-screen overlays for reveals. They mount with a fade-in animation
                  and are removed immediately (no fade-out) when their condition clears. */}
              <style>{`@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }`}</style>
            </div>
          </section>
        </main>
      </div>
      {revealStage === 1 && (
        <div
          style={{ zIndex: 9999, animation: "fadeIn 400ms forwards" }}
          className="fixed inset-0 rounded-4xl flex items-center justify-center bg-black/60"
        >
          <Image alt="" src={"/1.png"} width={800} height={100} className="rounded-4xl" />
        </div>
      )}

      {revealStage === 2 && (
        <div
          style={{ zIndex: 9999, animation: "fadeIn 400ms forwards" }}
          className="fixed inset-0 flex items-center justify-center bg-black/60"
        >
          <div className="mx-auto rounded-xl p-4 text-center">
            <p className="text-3xl text-white bg-violet-600 rounded-2xl px-24 py-5">
              خب چراااااااااا اینقدر اذیتم نکننننننننن 😒
            </p>
          </div>
        </div>
      )}

      {revealStage === 3 && (
        <div
          style={{ zIndex: 9999, animation: "fadeIn 400ms forwards" }}
          className="fixed inset-0 flex items-center justify-center bg-black/60"
        >
          <div className="flex flex-col items-center justify-center rounded-4xl bg-violet-600">
            <Image alt="" src={"/2.png"} width={800} height={100} className="rounded-4xl" />
            <p className="text-3xl text-white  pt-4 ">میکشمتتتتتتتتت</p>
            <p className="text-3xl text-white pt-2">ایندفه درست انتخاب نکنی مردی</p>
            <p className="text-3xl text-white pt-2">فهمیدی یا نهههه</p>
          </div>
        </div>
      )}
      {moves > 0 && moves <= countOfMoves_4 && revealStage === null && moves != countOfMoves_3 && (
        <>
          {/* <div className={`${titleStage === 0 && "animate-button-pulse"}`} */}
          {/* > */}
          <button
            type="button"
            disabled={titleStage === 6}
            onClick={handleNoClick}
            className={`fixed z-50 rounded-full border border-white/20 ${titleStage < 6 ? "bg-fuchsia-500/95 text-white" : "bg-white text-violet-900"}
              px-6 py-3 text-sm font-semibold 
                shadow-[0_20px_50px_-25px_rgba(232,121,249,0.9)] transition duration-200 
                ${titleStage === 6 && "animate-cta-glow"}`}
            style={{
              top: `${position.top}%`,
              left: `${position.left}%`,
              transform: "translate(-50%, -50%)",
              width: "144px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {titleStage < 6 ? <>نه اصلا</> : <>بله حتما</>}
          </button>
          {/* </div> */}
        </>
      )}
      {titleStage === 7 && (
        <div className="relative mt-6 flex h-56 w-full flex-col items-center justify-start overflow-visible rounded-4xl  p-6 shadow-[inset_0_0_120px_rgba(126,34,206,0.2)] sm:mt-8">
          <button
            type="button"
            disabled
            onClick={handleNoClick}
            className={`fixed z-50 rounded-full border border-white/20 bg-fuchsia-500/95 text-white
              px-6 py-3 text-sm font-semibold 
                shadow-[0_20px_50px_-25px_rgba(232,121,249,0.9)] transition duration-200 
                `}
            style={{
              top: `${position.top}%`,
              left: `${position.left}%`,
              transform: "translate(-50%, -50%)",
              width: "144px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            نه اصلا
          </button>
        </div>
      )}
    </>
  );
}
