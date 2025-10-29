// Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}



//  Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array (Example: filter numbers > 5)
function filterArray(arr) {
  return arr.filter(num => num > 5);
}



//  Factorial
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

//  Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}



// String functions
console.log("=== String Functions ===");
console.log("Reverse:", reverseString("hello"));
console.log("Character Count:", countCharacters("hello world"));
console.log("Capitalize:", capitalizeWords("hello world"));

// Array functions
console.log("\n=== Array Functions ===");
const nums = [3, 9, 1, 6, 2];
console.log("Max:", findMax(nums));
console.log("Min:", findMin(nums));
console.log("Sum:", sumArray(nums));
console.log("Filtered (>5):", filterArray(nums));

// Math functions
console.log("\n=== Math Functions ===");
console.log("Factorial(5):", factorial(5));
console.log("Is Prime(7):", isPrime(7));
console.log("Is Prime(8):", isPrime(8));
console.log("Fibonacci(7):", fibonacci(7));