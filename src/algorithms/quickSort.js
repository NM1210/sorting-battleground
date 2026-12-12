export function quickSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const compare = (a, b) =>
    direction === "ascending" ? a < b : a > b;

  const pushSwap = (i, j) => {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    steps.push({
      type: "swap",
      indices: [i, j],
      array: [...arr],
    });
  };

  const partition = (low, high) => {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      steps.push({
        type: "compare",
        indices: [j, high],
      });

      if (compare(arr[j], pivot)) {
        i++;
        if (i !== j) pushSwap(i, j);
      }
    }

    if (i + 1 !== high) pushSwap(i + 1, high);
    return i + 1;
  };

  const quickSort = (low, high) => {
    if (low < high) {
      const p = partition(low, high);
      quickSort(low, p - 1);
      quickSort(p + 1, high);
    }
  };

  quickSort(0, arr.length - 1);
  steps.push({ type: "done", array: [...arr] });

  return steps;
}