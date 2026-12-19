import type { DemoKey } from "@/data/projects";
import NexoraDemo from "@/components/demos/NexoraDemo";
import VelocityDemo from "@/components/demos/VelocityDemo";
import OrbitDemo from "@/components/demos/OrbitDemo";
import EstatiqDemo from "@/components/demos/EstatiqDemo";
import MedoraDemo from "@/components/demos/MedoraDemo";
import GrowthPilotDemo from "@/components/demos/GrowthPilotDemo";
import FlowstateDemo from "@/components/demos/FlowstateDemo";

const DEMOS: Record<DemoKey, () => React.JSX.Element> = {
  nexora: NexoraDemo,
  velocity: VelocityDemo,
  orbit: OrbitDemo,
  estatiq: EstatiqDemo,
  medora: MedoraDemo,
  growthpilot: GrowthPilotDemo,
  flowstate: FlowstateDemo,
};

export function ProjectDemo({ demo }: { demo: DemoKey }) {
  const Component = DEMOS[demo];
  return <Component />;
}
