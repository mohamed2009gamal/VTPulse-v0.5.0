import { useEffect, useRef, useState } from "react";

const WORD = "VenomTech"; // brand letters

// Timeline (ms) copied from README
const TIMELINE = {
  boot: 0,
  sweep: 600,
  typing: 1100,
  showing: 3600,
  glitch: 6000,
  deleting: 6500,
  exit: 8200,
  done: 9200,
};

export default function useIntroSequence(trigger = 0, { onComplete } = {}) {
  const [phase, setPhase] = useState("boot");
  const runKey = useRef(0);
  const timers = useRef([]);

  useEffect(() => {
    if (!trigger) return;
    runKey.current += 1;
    setPhase("boot");

    // schedule phases according to timeline
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];

    timers.current.push(
      setTimeout(() => setPhase("sweep"), TIMELINE.sweep - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => setPhase("typing"), TIMELINE.typing - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => setPhase("showing"), TIMELINE.showing - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => setPhase("glitch"), TIMELINE.glitch - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => setPhase("deleting"), TIMELINE.deleting - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => setPhase("exit"), TIMELINE.exit - TIMELINE.boot)
    );

    timers.current.push(
      setTimeout(() => {
        setPhase("done");
        onComplete?.("initial", false);
      }, TIMELINE.done - TIMELINE.boot)
    );

    return () => timers.current.forEach((t) => clearTimeout(t));
  }, [trigger, onComplete]);

  const cancel = () => {
    timers.current.forEach((t) => clearTimeout(t));
    setPhase("done");
    onComplete?.("initial", false);
  };

  return { phase, runKey: runKey.current, cancel, WORD };
}
