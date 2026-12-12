import { AlgorithmSelect } from "../controls/AlgorithmSelect";
import { DirectionToggle } from "../controls/DirectionToggle";
import { BarGrid } from "../visualizer/BarGrid";

export function BottomSection({ session }) {
  const locked = session.status !== "idle";

  return (
    <section className="section section-bottom">
      <BarGrid
        values={session.bottomArray}
        anchor="bottom"
        active={session.bottomActive}
      />

      <div className="controls-row footer-controls">
        <AlgorithmSelect
          value={session.bottomAlgo}
          onChange={session.setBottomAlgo}
          disabled={locked}
        />
        <DirectionToggle
          value={session.bottomDirection}
          onChange={session.setBottomDirection}
          disabled={locked}
        />
      </div>
    </section>
  );
}