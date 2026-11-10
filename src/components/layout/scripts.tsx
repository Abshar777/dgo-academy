"use client";
import Script from "next/script";
import { useState, useRef, useCallback } from "react";

// Scripts grouped by dependency order.
// Each group loads in parallel; the next group only starts after ALL scripts
// in the current group have finished — same logic as before, but using
// Next.js <Script> instead of document.createElement (which security scanners flag).
const SCRIPT_GROUPS: string[][] = [
  // ① Core — jQuery must be alone; everything else depends on it
  ["/js/jquery-3.7.1.min.js"],

  // ② Bootstrap + jQuery plugins (parallel)
  [
    "/js/bootstrap.min.js",
    "/js/validator.min.js",
    "/js/jquery.slicknav.js",
    "/js/jquery.waypoints.min.js",
    "/js/jquery.counterup.min.js",
    "/js/jquery.magnific-popup.min.js",
  ],

  // ③ Animation utilities (parallel)
  [
    "/js/SmoothScroll.js",
    "/js/parallaxie.js",
    "/js/gsap.min.js",
    "/js/magiccursor.js",
    "/js/SplitText.js",
    "/js/ScrollTrigger.min.js",
    "/js/jquery.mb.YTPlayer.min.js",
    "/js/wow.min.js",
    "/js/function.js",
  ],

  // ④ GSAP vendor extras
  ["/vendor/gsap/ScrollToPlugin.min.js", "/vendor/lenis.js"],

  // ⑤ Main theme — must be absolutely last
  ["/js/theme.js"],
];

const Scripts = () => {
  // activeGroup drives which groups are rendered into the DOM.
  // We start at 0 (only group ① is rendered) and advance as each group fully loads.
  const [activeGroup, setActiveGroup] = useState(0);

  // Use refs so onScriptLoad callbacks never capture stale values.
  const activeGroupRef = useRef(0);
  const loadedInGroup = useRef(0);

  // Called by every <Script onLoad>. Advances to the next group only once
  // every script in the current group has fired its onLoad.
  const onScriptLoad = useCallback((groupIndex: number, groupSize: number) => {
    // Ignore late-firing callbacks from already-completed groups.
    if (groupIndex !== activeGroupRef.current) return;

    loadedInGroup.current += 1;

    if (loadedInGroup.current >= groupSize) {
      loadedInGroup.current = 0;         // reset counter for the next group
      activeGroupRef.current += 1;       // advance synchronously (no stale read)
      setActiveGroup(activeGroupRef.current); // trigger re-render → next group mounts
    }
  }, []); // stable: no deps, relies entirely on refs

  return (
    <>
      {/*
        Render all groups up to (and including) the active one.
        Groups that are already done stay in the DOM untouched — React
        won't re-mount them because their `key` (the src path) hasn't changed.
      */}
      {SCRIPT_GROUPS.slice(0, activeGroup + 1).map((group, groupIdx) =>
        group.map((src) => (
          <Script
            key={src}
            src={src}
            strategy="afterInteractive"
            onLoad={() => onScriptLoad(groupIdx, group.length)}
          />
        ))
      )}
    </>
  );
};

export default Scripts;