# Sorting Battleground

A dual-lane sorting visualizer: two algorithms race on their own copy of the same numbers, so you
can watch how differently they get to the same answer.

**Live:** https://sorting.nikunjmiglani.dev

![Quick sort racing merge sort](docs/screenshot.png)

## Features

- Six algorithms: bubble, selection, insertion, merge, quick and heap sort.
- Two independently configured lanes, each with its own algorithm and ascending/descending toggle.
- Shared controls for array size and animation speed.
- Start, pause, resume and randomize at any point.
- Comparisons, swaps, overwrites and the sorted state are coloured as they happen.

## How it works

Each algorithm (`src/algorithms/`) doesn't sort in place on screen. It returns a list of
steps (compare, swap, overwrite, mark sorted). `useSortingSession` plays those steps back on a
timer, which is what makes pausing, resuming and changing speed mid-run straightforward, and lets
both lanes animate in lockstep.

## Run it locally

```bash
npm install
npm run dev
```

Built with React 19 and Vite.
