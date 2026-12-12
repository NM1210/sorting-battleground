export function BarGrid({ values = [], anchor, active = { indices: [], type: null, doneProgress: 0 } }) {
  const activeSet = new Set(active.indices || []);
  const isDone = active.type === "done";
  const doneProgress = active.doneProgress || 0;

  return (
    <div className={`bar-grid ${anchor}`}>
      {values.map((v, i) => {
        const isGreenDone = isDone && i < doneProgress;
        const isActive = !isDone && activeSet.has(i);
        const activeType = isGreenDone
          ? "done"
          : isActive
          ? active.type
          : null;

        return (
          <div
            key={i}
            className={[
              "bar",
              isActive || isGreenDone ? "bar-active" : "",
              activeType ? `bar-${activeType}` : "",
            ].join(" ")}
            style={{ height: `${Math.max(2, v)}px` }}
            title={String(v)}
          />
        );
      })}
    </div>
  );
}