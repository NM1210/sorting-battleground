export function heapSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const hasHigherPriority = (a, b) =>
    direction === "ascending" ? a > b : a < b;

  const heapify = (n, i) => {
    let extreme = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      steps.push({ type: "compare", indices: [left, extreme] });
      if (hasHigherPriority(arr[left], arr[extreme])) {
        extreme = left;
      }
    }

    if (right < n) {
      steps.push({ type: "compare", indices: [right, extreme] });
      if (hasHigherPriority(arr[right], arr[extreme])) {
        extreme = right;
      }
    }

    if (extreme !== i) {
      [arr[i], arr[extreme]] = [arr[extreme], arr[i]];
      steps.push({
        type: "swap",
        indices: [i, extreme],
        array: [...arr],
      });
      heapify(n, extreme);
    }
  };

  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    heapify(arr.length, i);
  }

  for (let end = arr.length - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    steps.push({
      type: "swap",
      indices: [0, end],
      array: [...arr],
    });

    heapify(end, 0);
  }

  steps.push({ type: "done", array: [...arr] });
  return steps;
}