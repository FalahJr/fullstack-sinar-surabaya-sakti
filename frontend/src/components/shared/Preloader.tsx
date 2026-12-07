"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Preloader — logo perusahaan + counter persen besar + garis progres.
 * Keluar dengan panel tersapu ke atas diikuti tirai merah brand.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    document.body.classList.add("preloader-active");

    if (document.readyState === "complete") {
      loadedRef.current = true;
    } else {
      const onLoad = () => {
        loadedRef.current = true;
      };
      window.addEventListener("load", onLoad, { once: true });
    }

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const target = loadedRef.current ? 100 : 88;
        const inc = loadedRef.current ? 9 : Math.random() * 7 + 2;
        return Math.min(prev + inc, target);
      });
    }, 90);

    const safety = window.setTimeout(() => {
      loadedRef.current = true;
    }, 5000);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100 && !hidden) {
      // Jeda singkat supaya penampang kabel utuh sempat terlihat
      const t = window.setTimeout(() => {
        setHidden(true);
        document.body.classList.remove("preloader-active");
        window.setTimeout(() => setRemoved(true), 1100);
      }, 450);
      return () => window.clearTimeout(t);
    }
  }, [progress, hidden]);

  if (removed) return null;

  return (
    <div
      id="preloader"
      className={hidden ? "preloader-hide" : ""}
      aria-hidden="true"
    >
      <div className="preloader-curtain" />
      <div className="preloader-panel">
        <div className="preloader-center">
          <div className="preloader-logo">
            <Image
              src="/images/cakra-group/LOGO-3S-SBY.png"
              alt=""
              width={1600}
              height={1389}
              sizes="132px"
              preload
            />
          </div>

          <div className="preloader-brand">
            <span className="preloader-name">SINAR SURABAYASAKTI</span>
            <span className="preloader-sub">SUPREME Cable Distributor</span>
          </div>
        </div>

        <div className="preloader-meta preloader-meta-left">
          Est. 1992
          <span>Sidoarjo, Jawa Timur</span>
        </div>
        <div className="preloader-meta preloader-meta-right">
          <span className="preloader-pct">
            {String(Math.round(progress)).padStart(3, "0")}
          </span>
          <span className="preloader-pct-unit">%</span>
        </div>

        <div className="preloader-line">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </div>
  );
}
