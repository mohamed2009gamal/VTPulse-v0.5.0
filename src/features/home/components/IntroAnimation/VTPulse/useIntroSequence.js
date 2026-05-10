import { useCallback, useEffect, useRef, useState } from "react";

export const WORD = "VTPulse";
export const LETTERS = WORD.split("");

export const TIMELINE = {
  boot: 0,
  sweep: 600,
  typing: 1100,
  showing: 3600,
  glitch1: 6000,
  glitch2: 6220,
  deleting: 6500,
  exit: 8200,
  done: 9200,
};

const createHiddenStates = () => LETTERS.map(() => "hidden");

export function useIntroSequence({ trigger = 1, onComplete } = {}) {
  const [phase, setPhase] = useState("boot");
  const [letterStates, setLetterStates] = useState(createHiddenStates);
  const [glitchSet, setGlitchSet] = useState(new Set());
  const timers = useRef([]);

  const addTimer = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const setLetter = useCallback((index, state) => {
    setLetterStates((prev) => {
      const next = [...prev];
      next[index] = state;
      return next;
    });
  }, []);

  const triggerGlitch = useCallback(() => {
    const picks = new Set();
    while (picks.size < Math.min(4, LETTERS.length)) {
      picks.add(Math.floor(Math.random() * LETTERS.length));
    }
    setGlitchSet(picks);
    addTimer(() => setGlitchSet(new Set()), 580);
  }, [addTimer]);

  const revealLetters = useCallback(() => {
    LETTERS.forEach((_, index) => {
      addTimer(() => setLetter(index, "in"), index * 195);
    });
  }, [addTimer, setLetter]);

  const deleteLetters = useCallback(() => {
    [...LETTERS].reverse().forEach((_, index) => {
      const reverseIndex = LETTERS.length - 1 - index;
      addTimer(() => setLetter(reverseIndex, "out"), index * 115);
    });
  }, [addTimer, setLetter]);

  const skip = useCallback(() => {
    clearAll();
    setPhase("exit");
    addTimer(() => {
      setPhase("done");
      onComplete?.();
    }, TIMELINE.done - TIMELINE.exit);
  }, [addTimer, clearAll, onComplete]);

  useEffect(() => {
    if (!trigger) {
      return undefined;
    }

    clearAll();
    setPhase("boot");
    setLetterStates(createHiddenStates());
    setGlitchSet(new Set());

    addTimer(() => setPhase("sweep"), TIMELINE.sweep);
    addTimer(() => {
      setPhase("typing");
      revealLetters();
    }, TIMELINE.typing);
    addTimer(() => setPhase("showing"), TIMELINE.showing);
    addTimer(() => {
      setPhase("glitch");
      triggerGlitch();
    }, TIMELINE.glitch1);
    addTimer(triggerGlitch, TIMELINE.glitch2);
    addTimer(() => {
      setPhase("deleting");
      deleteLetters();
    }, TIMELINE.deleting);
    addTimer(() => setPhase("exit"), TIMELINE.exit);
    addTimer(() => {
      setPhase("done");
      onComplete?.();
    }, TIMELINE.done);

    return clearAll;
  }, [addTimer, clearAll, deleteLetters, onComplete, revealLetters, trigger, triggerGlitch]);

  return { phase, letterStates, glitchSet, skip };
}
