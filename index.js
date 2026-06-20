function findFirstIndexWithDiff(arr, start, targetDiff) {
  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const expected = start + mid;
    const diff = arr[mid] - expected;

    if (diff >= targetDiff) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}

function findMissingNumbers(arr, start) {
  const firstMissingIndex = findFirstIndexWithDiff(arr, start, 1);
  const secondMissingIndex = findFirstIndexWithDiff(arr, start, 2);

  const firstMissing = start + firstMissingIndex;
  const secondMissing = start + secondMissingIndex + 1;

  return [firstMissing, secondMissing];
}

// Example usage
const sortedNumbersArray = [1, 3, 4, 5, 6, 7, 8, 10];

findMissingNumbers(sortedNumbersArray, 1);
// Output: [2, 9]
