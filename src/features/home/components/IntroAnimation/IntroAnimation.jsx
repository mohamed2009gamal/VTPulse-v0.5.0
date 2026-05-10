import { useEffect, useState } from "react";
import { useTheme } from "../../../../contexts/ThemeContext";
import { VTPulseDark, VTPulseLight } from "./VTPulse";

const IntroAnimation = ({ trigger = 0, onComplete }) => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (trigger > 0) {
      setIsVisible(true);
    }
  }, [trigger]);

  const handleComplete = () => {
    setIsVisible(false);
    onComplete?.();
  };

  if (!isVisible) {
    return null;
  }

  return theme === "light" ? (
    <VTPulseLight trigger={trigger} onComplete={handleComplete} />
  ) : (
    <VTPulseDark trigger={trigger} onComplete={handleComplete} />
  );
};

export default IntroAnimation;
