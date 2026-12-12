import { AlgorithmSelect } from "../controls/AlgorithmSelect";
import { DirectionToggle } from "../controls/DirectionToggle";
import { BarGrid } from "../visualizer/BarGrid";

export function TopSection({ session }) {
  const locked = session.status !== "idle";

  return (
    <section className="section section-top">
      <div className="controls-row">
        <AlgorithmSelect
          value={session.topAlgo}
          onChange={session.setTopAlgo}
          disabled={locked}
        />
        <DirectionToggle
          value={session.topDirection}
          onChange={session.setTopDirection}
          disabled={locked}
        />
      </div>

      <BarGrid
        values={session.topArray}
        anchor="top"
        active={session.topActive}
      />
    </section>
  );
}