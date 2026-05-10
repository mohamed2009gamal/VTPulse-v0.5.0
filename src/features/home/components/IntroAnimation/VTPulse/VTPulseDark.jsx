import { useEffect, useRef } from "react";
import styles from "./VTPulseDark.module.css";
import { LETTERS, useIntroSequence } from "./useIntroSequence";

function drawHexGrid(canvas, color = "rgba(59,130,246,0.06)") {
  if (!canvas) return;

  canvas.width = canvas.offsetWidth || 800;
  canvas.height = canvas.offsetHeight || 600;

  const ctx = canvas.getContext("2d");
  const size = 24;
  const width = size * 2;
  const height = Math.sqrt(3) * size;

  ctx.strokeStyle = color;
  ctx.lineWidth = 0.8;

  for (let row = -1; row < canvas.height / height + 2; row += 1) {
    for (let col = -1; col < canvas.width / width + 2; col += 1) {
      const x = col * width * 0.75 + (row % 2 === 0 ? 0 : width * 0.375);
      const y = row * height * 0.5;
      ctx.beginPath();
      for (let angleIndex = 0; angleIndex < 6; angleIndex += 1) {
        const angle = (Math.PI / 3) * angleIndex - Math.PI / 6;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        if (angleIndex === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
}

export default function VTPulseDark({ trigger = 1, onComplete }) {
  const { phase, letterStates, glitchSet, skip } = useIntroSequence({ trigger, onComplete });
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawHexGrid(canvasRef.current, "rgba(59,130,246,0.055)");
    }
  }, [trigger, phase]);

  if (phase === "done") {
    return null;
  }

  const isShowing = phase === "showing" || phase === "glitch";

  return (
    <div className={styles.root} data-phase={phase}>
      <canvas ref={canvasRef} className={styles.hexCanvas} />
      <div className={styles.orb} />
      <div className={styles.scan} />
      {phase === "sweep" && <div className={styles.sweep} />}

      <div className={`${styles.brackets} ${phase !== "boot" ? styles.visible : ""}`}>
        <div className={`${styles.corner} ${styles.tl}`} />
        <div className={`${styles.corner} ${styles.tr}`} />
        <div className={`${styles.corner} ${styles.bl}`} />
        <div className={`${styles.corner} ${styles.br}`} />
      </div>

      <div className={styles.logoWrap}>
        <div className={styles.pulseRing} />
        <div className={styles.pulseRing} />
        <div className={styles.pulseRing} />

        <div className={styles.logo}>
          {LETTERS.map((char, index) => {
            const state = letterStates[index];
            const stateClass = glitchSet.has(index)
              ? styles.stateGlitch
              : state === "in"
                ? styles.stateIn
                : state === "out"
                  ? styles.stateOut
                  : "";

            return (
              <span key={index} className={`${styles.char} ${stateClass}`}>
                {char}
              </span>
            );
          })}
        </div>

        <div className={styles.bar} />
      </div>

      <div
        className={`${styles.tagline} ${
          isShowing ? styles.tagIn : phase === "deleting" ? styles.tagOut : ""
        }`}
      >
        pulse · build · future
      </div>

      <div className={`${styles.status} ${isShowing ? styles.statusOn : ""}`}>
        <div className={styles.statusDot} />
        SYSTEM ONLINE
      </div>

      <div className={styles.progress}>
        <div className={`${styles.progressFill} ${phase !== "boot" ? styles.running : ""}`} />
      </div>

      <button type="button" className={styles.skip} onClick={skip}>
        SKIP_
      </button>
    </div>
  );
}
