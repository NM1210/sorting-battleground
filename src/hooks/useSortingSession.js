import { useEffect, useRef, useState } from "react";
import { SORT_ALGORITHMS } from "../algorithms";
import { generateRandomArray } from "../utils/randomArray";
import { DEFAULT_SIZE, MIN_SIZE, MAX_SIZE } from "../utils/constants";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function isSortedByDirection(array, direction) {
  for (let i = 1; i < array.length; i++) {
    if (direction === "ascending") {
      if (array[i - 1] > array[i]) return false;
    } else {
      if (array[i - 1] < array[i]) return false;
    }
  }
  return true;
}

export function useSortingSession() {
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [speed, setSpeed] = useState(50);
  const [status, setStatus] = useState("idle"); // idle | running | paused

  const [topArray, setTopArray] = useState(() =>
    generateRandomArray(DEFAULT_SIZE)
  );
  const [bottomArray, setBottomArray] = useState(() =>
    generateRandomArray(DEFAULT_SIZE)
  );

  const [topAlgo, setTopAlgo] = useState("bubble");
  const [bottomAlgo, setBottomAlgo] = useState("bubble");

  const [topDirection, setTopDirection] = useState("ascending");
  const [bottomDirection, setBottomDirection] = useState("ascending");

  const [topActive, setTopActive] = useState({
    indices: [],
    type: null,
    doneProgress: 0,
  });
  const [bottomActive, setBottomActive] = useState({
    indices: [],
    type: null,
    doneProgress: 0,
  });

  const speedRef = useRef(speed);
  const statusRef = useRef(status);
  const pauseRef = useRef(false);
  const runIdRef = useRef(0);
  const sizeRef = useRef(DEFAULT_SIZE);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const getDelayMs = () => {
    // Higher slider value = faster animation.
    return Math.max(8, 220 - speedRef.current * 2);
  };

  const clearHighlights = () => {
    setTopActive({ indices: [], type: null, doneProgress: 0 });
    setBottomActive({ indices: [], type: null, doneProgress: 0 });
  };

  const createFreshArrays = (nextSize) => {
    const safeSize = clamp(Number(nextSize) || DEFAULT_SIZE, MIN_SIZE, MAX_SIZE);
    return {
      safeSize,
      top: generateRandomArray(safeSize),
      bottom: generateRandomArray(safeSize),
    };
  };

  const randomizeArrays = (nextSize = sizeRef.current) => {
    runIdRef.current += 1; // cancel any running animation
    pauseRef.current = false;
    setStatus("idle");
    clearHighlights();

    const { safeSize, top, bottom } = createFreshArrays(nextSize);
    setSize(safeSize);
    setTopArray(top);
    setBottomArray(bottom);
  };

  const handleSizeChange = (nextSize) => {
    const safeSize = clamp(Number(nextSize) || DEFAULT_SIZE, MIN_SIZE, MAX_SIZE);

    if (statusRef.current !== "idle") return; // locked while running or paused

    setSize(safeSize);
    const fresh = createFreshArrays(safeSize);
    setTopArray(fresh.top);
    setBottomArray(fresh.bottom);
    clearHighlights();
  };

  const waitIfPaused = async (currentRunId) => {
    while (pauseRef.current && runIdRef.current === currentRunId) {
      await sleep(30);
    }
  };

  const animateDoneSweep = async (setActive, length, currentRunId) => {
    for (let progress = 1; progress <= length; progress++) {
      if (runIdRef.current !== currentRunId) return;

      await waitIfPaused(currentRunId);
      if (runIdRef.current !== currentRunId) return;

      setActive({
        indices: [],
        type: "done",
        doneProgress: progress,
      });

      // A little faster than the main sort steps so the sweep feels smooth.
      await sleep(Math.max(10, getDelayMs() / 2));
    }

    setActive({
      indices: [],
      type: "done",
      doneProgress: length,
    });
  };

  const runSteps = async (steps, setArray, setActive, currentRunId, arrayLength) => {
    for (const step of steps) {
      if (runIdRef.current !== currentRunId) return;

      await waitIfPaused(currentRunId);
      if (runIdRef.current !== currentRunId) return;

      if (step.type === "compare") {
        setActive({
          indices: step.indices || [],
          type: "compare",
          doneProgress: 0,
        });
        await sleep(getDelayMs());
        continue;
      }

      if (step.type === "swap" || step.type === "overwrite") {
        setActive({
          indices: step.indices || [],
          type: step.type,
          doneProgress: 0,
        });

        if (step.array) {
          setArray(step.array);
        }

        await sleep(getDelayMs());
        setActive({ indices: [], type: null, doneProgress: 0 });
        continue;
      }

      if (step.type === "done") {
        if (step.array) {
          setArray(step.array);
        }

        // Sweep green from left to right and then keep it green.
        await animateDoneSweep(setActive, arrayLength, currentRunId);
      }
    }
  };

  const startComparison = async () => {
    if (statusRef.current !== "idle") return;

    const currentRunId = ++runIdRef.current;
    pauseRef.current = false;
    clearHighlights();
    setStatus("running");

    const topSteps = SORT_ALGORITHMS[topAlgo](topArray, topDirection);
    const bottomSteps = SORT_ALGORITHMS[bottomAlgo](bottomArray, bottomDirection);

    await Promise.all([
      runSteps(topSteps, setTopArray, setTopActive, currentRunId, topArray.length),
      runSteps(
        bottomSteps,
        setBottomArray,
        setBottomActive,
        currentRunId,
        bottomArray.length
      ),
    ]);

    if (runIdRef.current === currentRunId) {
      setStatus("idle");
    }
  };

  const toggleStartPauseResume = () => {
    if (statusRef.current === "idle") {
      startComparison();
      return;
    }

    if (statusRef.current === "running") {
      pauseRef.current = true;
      setStatus("paused");
      return;
    }

    if (statusRef.current === "paused") {
      pauseRef.current = false;
      setStatus("running");
    }
  };

  const isFullySortedNow =
    status === "idle" &&
    isSortedByDirection(topArray, topDirection) &&
    isSortedByDirection(bottomArray, bottomDirection);

  return {
    size,
    speed,
    setSpeed,
    status,
    topArray,
    bottomArray,
    topAlgo,
    bottomAlgo,
    topDirection,
    bottomDirection,
    setTopAlgo,
    setBottomAlgo,
    setTopDirection,
    setBottomDirection,
    topActive,
    bottomActive,
    handleSizeChange,
    randomizeArrays,
    toggleStartPauseResume,
    isFullySortedNow,
  };
}