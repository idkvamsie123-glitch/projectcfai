export const bubbleSort = (arr) => {
  let comparisons = 0
  let data = [...arr]

  const start = performance.now()

  for (let i = 0; i < data.length - 1; i++) {
    for (let j = 0; j < data.length - i - 1; j++) {
      comparisons++

      if (data[j] > data[j + 1]) {
        [data[j], data[j + 1]] = [data[j + 1], data[j]]
      }
    }
  }

  const end = performance.now()

  return {
    sorted: data,
    comparisons,
    executionTime: (end - start).toFixed(4),
    complexity: "O(n²)"
  }
}