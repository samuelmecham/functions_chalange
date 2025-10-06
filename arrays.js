// array_challenges.js

// Array Challenges 1-5

// Challenge 1: Find Largest Number
// Goal: Find the largest number in an array.
// Error: Incorrect largest number returned.
function findLargestNumber(arr) {
    return Math.max(...arr)
  // Your code here (Hint: Use Math.max(...arr))
  // Example: return Math.max(...arr);
}

console.log(findLargestNumber([3, 6, 2, 8, 4])); // Expected: 8

// Challenge 2: Remove Duplicates
// Goal: Remove duplicate elements from an array.
// Error: Array with duplicates or incorrect unique elements.
function removeDuplicates(arr) {
    return [...new Set(arr)]
  // Your code here (Hint: Use Set to remove duplicates)
  // Example: return Array.from(new Set(arr));
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // Expected: [1, 2, 3, 4, 5]

// Challenge 3: Filter Even Numbers
// Goal: Filter an array to include only even numbers.
// Error: Array with incorrect even numbers or missing even numbers.
function filterEvenNumbers(arr) {
    const evenNumbers = arr.filter(function(number) {
        return number % 2 === 0; // Returns true if the number is even
  });
  return evenNumbers;
  // Your code here (Hint: Use the filter method)
  // Example: return arr.filter(num => num % 2 === 0);
}

// the others wer optional