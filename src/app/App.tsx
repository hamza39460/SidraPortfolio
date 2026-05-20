import { useEffect, useState } from "react";
import WhoIAm from "../imports/WhoIAm";
import CustomCursor from "./components/CustomCursor";
import MobileLayout from "./MobileLayout";
import MouseTrail from "./components/MouseTrail";

function useDesktopPointer() {
  const [canUseCursorEffects, setCanUseCursorEffects] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );

    const updateCanUseCursorEffects = () => {
      setCanUseCursorEffects(mediaQuery.matches);
    };

    updateCanUseCursorEffects();
    mediaQuery.addEventListener("change", updateCanUseCursorEffects);

    return () => {
      mediaQuery.removeEventListener("change", updateCanUseCursorEffects);
    };
  }, []);

  return canUseCursorEffects;
}

export default function App() {
  const canUseCursorEffects = useDesktopPointer();

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      {canUseCursorEffects && (
        <>
          <CustomCursor />
          <MouseTrail />
        </>
      )}

      {/* Full-width background layers - anchored to the desktop viewport */}
      <div className="hidden md:block fixed inset-0 left-0 right-0 pointer-events-none">
        {/* Dark navy background - Hero section */}
        <div className="absolute bg-[#111343] h-[2457px] left-0 right-0 top-0 w-screen" />

        {/* White background - Middle sections */}
        <div className="absolute bg-white h-[3971px] left-0 right-0 top-[2457px] w-screen" />

        {/* Dark navy background - Bottom section */}
        <div className="absolute bg-[#111343] h-[1046px] left-0 right-0 top-[6428px] w-screen" />
        <div className="absolute bg-[rgba(17,19,67,0.5)] h-[1001px] left-0 right-0 top-[6428px] w-screen" />
      </div>

      {/* Content wrapper with responsive scaling */}
      <div className="hidden md:block relative w-full flex justify-center">
        <div className="w-full max-w-[1440px] mx-auto">
          {/* Scale down on tablet and desktop breakpoints */}
          <div className="origin-top md:scale-[0.65] lg:scale-[0.8] xl:scale-90 2xl:scale-100">
            <WhoIAm />
          </div>
        </div>
      </div>

      <div className="block md:hidden">
        <MobileLayout />
      </div>
    </div>
  );
}
