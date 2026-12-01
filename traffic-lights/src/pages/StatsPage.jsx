
import StatsBar from "../components/StatsBar";
import { useTrafficLights } from "../context/TrafficLightsContext";

function StatsPage() {
  const {
    clicks,
    totalClicks,
    currentSignal,
    orientation,
    isAutomatic,
  } = useTrafficLights();

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Статистика</h1>

      <StatsBar
        clicks={clicks}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
        readOnly
      />
    </section>
  );
}

export default StatsPage;
