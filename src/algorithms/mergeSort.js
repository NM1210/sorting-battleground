export function mergeSortSteps(array, direction = "ascending") {
  const arr = [...array];
  const steps = [];

  const goesBefore = (a, b) =>
    direction === "ascending" ? a <= b : a >= b;

  const merge = (left, mid, right) => {
    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      steps.push({
        type: "compare",
        indices: [left + i, mid + 1 + j],
      });

      if (goesBefore(leftPart[i], rightPart[j])) {
        arr[k] = leftPart[i];
        steps.push({
          type: "overwrite",
          indices: [k],
          array: [...arr],
        });
        i++;
      } else {
        arr[k] = rightPart[j];
        steps.push({
          type: "overwrite",
          indices: [k],
          array: [...arr],
        });
        j++;
      }
      k++;
    }

    while (i < leftPart.length) {
      arr[k] = leftPart[i];
      steps.push({
        type: "overwrite",
        indices: [k],
        array: [...arr],
      });
      i++;
      k++;
    }

    while (j < rightPart.length) {
      arr[k] = rightPart[j];
      steps.push({
        type: "overwrite",
        indices: [k],
        array: [...arr],
      });
      j++;
      k++;
    }
  };

  const mergeSort = (left, right) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    mergeSort(left, mid);
    mergeSort(mid + 1, right);
    merge(left, mid, right);
  };

  mergeSort(0, arr.length - 1);
  steps.push({ type: "done", array: [...arr] });

  return steps;
}