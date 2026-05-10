import VTPulseDark from "./VTPulseDark";
import VTPulseLight from "./VTPulseLight";
import { useTheme } from "../../contexts/ThemeContext";

const VTPulseAuto = ({ trigger = 1, onComplete }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return isDark ? (
    <VTPulseDark trigger={trigger} onComplete={onComplete} />
  ) : (
    <VTPulseLight trigger={trigger} onComplete={onComplete} />
  );
};

export { VTPulseDark, VTPulseLight, VTPulseAuto };
export default VTPulseAuto;
