export function generateRandomArray(size) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 200) + 1
  );
}