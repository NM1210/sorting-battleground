export function selectionSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const shouldReplace = (candidate, currentBest) =>
    direction === "ascending"
      ? candidate < currentBest
      : candidate > currentBest;

  for (let i = 0; i < arr.length - 1; i++) {
    let bestIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      steps.push({ type: "compare", indices: [j, bestIndex] });

      if (shouldReplace(arr[j], arr[bestIndex])) {
        bestIndex = j;
      }
    }

    if (bestIndex !== i) {
      [arr[i], arr[bestIndex]] = [arr[bestIndex], arr[i]];
      steps.push({
        type: "swap",
        indices: [i, bestIndex],
        array: [...arr],
      });
    }
  }

  steps.push({ type: "done", array: [...arr] });
  return steps;
}