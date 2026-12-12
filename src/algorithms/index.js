import { bubbleSortSteps } from "./bubbleSort";
import { quickSortSteps } from "./quickSort";
import { selectionSortSteps } from "./selectionSort";
import { insertionSortSteps } from "./insertionSort";
import { mergeSortSteps } from "./mergeSort";
import { heapSortSteps } from "./heapSort";

export const SORT_ALGORITHMS = {
  bubble: bubbleSortSteps,
  quick: quickSortSteps,
  selection: selectionSortSteps,
  insertion: insertionSortSteps,
  merge: mergeSortSteps,
  heap: heapSortSteps,
};