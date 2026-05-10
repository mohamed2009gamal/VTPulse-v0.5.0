import React from "react";
import useIntroSequence from "./useIntroSequence";
import styles from "./VTPulseLight.module.css";
import AnimatedLogo from "../IntroAnimation/AnimatedLogo";

const VTPulseLight = ({ trigger = 1, onComplete }) => {
  const { phase, runKey } = useIntroSequence(trigger, { onComplete });

  return (
    <div className={styles.vtpulseRoot} aria-hidden={phase === "done"}>
      <div className={styles.pulseContainer}>
        {(phase === "showing" || phase === "glitch") && (
          <>
            <div className={styles.pulseRing} />
            <div className={styles.pulseRing} />
            <div className={styles.pulseRing} />
          </>
        )}

        <div className={styles.brandWrapper}>
          <AnimatedLogo phase={phase} runKey={runKey} />
        </div>
      </div>
    </div>
  );
};

export default VTPulseLight;
