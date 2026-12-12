export function insertionSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const shouldShift = (left, key) =>
    direction === "ascending" ? left > key : left < key;

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    while (j >= 0) {
      steps.push({ type: "compare", indices: [j, i] });

      if (!shouldShift(arr[j], key)) break;

      arr[j + 1] = arr[j];
      steps.push({
        type: "overwrite",
        indices: [j + 1],
        array: [...arr],
      });

      j--;
    }

    arr[j + 1] = key;
    steps.push({
      type: "overwrite",
      indices: [j + 1],
      array: [...arr],
    });
  }

  steps.push({ type: "done", array: [...arr] });
  return steps;
}