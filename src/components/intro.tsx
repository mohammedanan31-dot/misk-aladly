"use client";

import { PeacockFan, ShiningLogo } from "./peacock";

/**
 * Opening moment on the first visit of a session: the tail fans open, light sweeps the logo,
 * then the logo flies up to its place in the header and the curtain lifts (about 2.6 s, pure CSS).
 * The inline script in the layout marks returning visits (and reduced motion) before the first
 * paint, so it never flashes. A click skips it.
 */
export function Intro() {
  return (
    <div
      className="intro"
      aria-hidden="true"
      onClick={() => document.documentElement.classList.add("intro-done")}
    >
      <div className="intro-fan-wrap">
        <PeacockFan auto count={19} id="intro-fan" className="h-full w-full" />
      </div>
      <div className="intro-logo">
        <ShiningLogo priority className="h-full" alt="" sizes="240px" />
      </div>
      <p className="intro-word font-latin">
        <b>MISK</b> ALADLY
      </p>
    </div>
  );
}

/** Runs before paint: skip the intro for returning visits in this session and for reduced motion. */
export const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('misk-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-done')}else{sessionStorage.setItem('misk-intro','1');d.classList.add('intro-play');setTimeout(function(){d.classList.add('intro-done')},3200)}}catch(e){document.documentElement.classList.add('intro-done')}`;
