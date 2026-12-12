import { SizeControl } from "../controls/SizeControl";
import { SpeedControl } from "../controls/SpeedControl";

export function MiddleControls({ session }) {
  const isLocked = session.status !== "idle";

  const startLabel =
    session.status === "running"
      ? "Pause"
      : session.status === "paused"
      ? "Resume"
      : session.isFullySortedNow
      ? "Restart"
      : "Start";

  const handlePrimaryClick = () => {
    if (session.status === "idle" && session.isFullySortedNow) {
      session.randomizeArrays(session.size);
      return;
    }

    session.toggleStartPauseResume();
  };

  return (
    <section className="middle-strip">
      <div className="common-panel">
        <div className="slider-block">
          <SizeControl
            value={session.size}
            onChange={session.handleSizeChange}
            disabled={isLocked}
          />
        </div>

        <div className="action-stack">
          <button className="primary-btn" onClick={handlePrimaryClick}>
            {startLabel}
          </button>
          <button
            className="secondary-btn"
            onClick={() => session.randomizeArrays(session.size)}
          >
            Randomize
          </button>
        </div>

        <div className="slider-block">
          <SpeedControl value={session.speed} onChange={session.setSpeed} />
        </div>
      </div>
    </section>
  );
}