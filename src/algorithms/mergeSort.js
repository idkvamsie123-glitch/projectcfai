let comparisons = 0

function merge(left, right) {
  let result = []

  while (left.length && right.length) {
    comparisons++

    if (left[0] < right[0]) {
      result.push(left.shift())
    } else {
      result.push(right.shift())
    }
  }

  return [...result, ...left, ...right]
}

function mergeSortRecursive(arr) {
  if (arr.length <= 1) return arr

  const middle = Math.floor(arr.length / 2)

  const left = mergeSortRecursive(arr.slice(0, middle))
  const right = mergeSortRecursive(arr.slice(middle))

  return merge(left, right)
}

export const mergeSort = (arr) => {
  comparisons = 0

  const start = performance.now()

  const sorted = mergeSortRecursive([...arr])

  const end = performance.now()

  return {
    sorted,
    comparisons,
    executionTime: (end - start).toFixed(4),
    complexity: "O(n log n)"
  }
}