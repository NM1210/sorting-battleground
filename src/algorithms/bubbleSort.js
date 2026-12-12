export function bubbleSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const shouldSwap = (a, b) =>
    direction === "ascending" ? a > b : a < b;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({ type: "compare", indices: [j, j + 1] });

      if (shouldSwap(arr[j], arr[j + 1])) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        steps.push({
          type: "swap",
          array: [...arr],
        });
      }
    }
  }

  steps.push({ type: "done", array: [...arr] });

  return steps;
}