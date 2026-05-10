import VTPulseDark from "./VTPulseDark";
import VTPulseLight from "./VTPulseLight";

export { VTPulseDark, VTPulseLight };

export function VTPulseAuto(props) {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  return prefersDark ? <VTPulseDark {...props} /> : <VTPulseLight {...props} />;
}

export default VTPulseAuto;
