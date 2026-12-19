import type { CSSProperties } from "react";

interface Copo {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  simbolo: string;
  soloEscritorio?: boolean;
}

const COPOS: Copo[] = [
  { left: "2%", size: 20, duration: "11s", delay: "-1s", opacity: 0.78, drift: "18px", simbolo: "❄" },
  { left: "6%", size: 15, duration: "15s", delay: "-7s", opacity: 0.62, drift: "-14px", simbolo: "❅", soloEscritorio: true },
  { left: "10%", size: 24, duration: "12.5s", delay: "-4s", opacity: 0.72, drift: "20px", simbolo: "❄" },
  { left: "15%", size: 17, duration: "16.5s", delay: "-10s", opacity: 0.6, drift: "-16px", simbolo: "❆", soloEscritorio: true },
  { left: "19%", size: 22, duration: "13s", delay: "-2.5s", opacity: 0.75, drift: "16px", simbolo: "❅" },
  { left: "24%", size: 16, duration: "17.5s", delay: "-12s", opacity: 0.58, drift: "-14px", simbolo: "❄", soloEscritorio: true },
  { left: "29%", size: 25, duration: "11.5s", delay: "-6s", opacity: 0.72, drift: "22px", simbolo: "❄" },
  { left: "34%", size: 18, duration: "14.5s", delay: "-9s", opacity: 0.65, drift: "-18px", simbolo: "❅", soloEscritorio: true },
  { left: "39%", size: 21, duration: "13.5s", delay: "-3s", opacity: 0.74, drift: "14px", simbolo: "❄" },
  { left: "44%", size: 16, duration: "16s", delay: "-11s", opacity: 0.6, drift: "-15px", simbolo: "❆", soloEscritorio: true },
  { left: "49%", size: 24, duration: "12s", delay: "-1.5s", opacity: 0.76, drift: "18px", simbolo: "❄" },
  { left: "54%", size: 17, duration: "15.5s", delay: "-8s", opacity: 0.62, drift: "-16px", simbolo: "❅", soloEscritorio: true },
  { left: "59%", size: 22, duration: "13s", delay: "-5s", opacity: 0.72, drift: "16px", simbolo: "❄" },
  { left: "64%", size: 16, duration: "17s", delay: "-13s", opacity: 0.58, drift: "-14px", simbolo: "❆", soloEscritorio: true },
  { left: "69%", size: 25, duration: "12.2s", delay: "-4.2s", opacity: 0.75, drift: "20px", simbolo: "❄" },
  { left: "74%", size: 18, duration: "15s", delay: "-9.5s", opacity: 0.64, drift: "-16px", simbolo: "❅", soloEscritorio: true },
  { left: "79%", size: 21, duration: "13.8s", delay: "-6.5s", opacity: 0.74, drift: "15px", simbolo: "❄" },
  { left: "84%", size: 16, duration: "16.2s", delay: "-2s", opacity: 0.62, drift: "-14px", simbolo: "❆", soloEscritorio: true },
  { left: "89%", size: 23, duration: "12.8s", delay: "-10.5s", opacity: 0.74, drift: "18px", simbolo: "❅" },
  { left: "93%", size: 18, duration: "14.8s", delay: "-3.8s", opacity: 0.66, drift: "-14px", simbolo: "❄" },
  { left: "97%", size: 16, duration: "15.8s", delay: "-7.5s", opacity: 0.6, drift: "12px", simbolo: "❅", soloEscritorio: true },
];

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {COPOS.map((copo, idx) => {
        const style = {
          left: copo.left,
          fontSize: `${copo.size}px`,
          opacity: copo.opacity,
          animationDuration: copo.duration,
          animationDelay: copo.delay,
          "--snow-drift": copo.drift,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`snowflake ${copo.soloEscritorio ? "hidden sm:inline-flex" : ""}`}
          >
            {copo.simbolo}
          </span>
        );
      })}
    </div>
  );
}
