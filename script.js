/***************************************
 * STRING MANIPULATION FUNCTIONS
 ***************************************/

// 1. Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Example
console.log("Reverse:", reverseString("hello"));


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// Example
console.log("Character Count:", countCharacters("hello world"));


// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// Example
console.log("Capitalized:", capitalizeWords("hello world from javascript"));



/***************************************
 * ARRAY FUNCTIONS
 ***************************************/

// 4. Find Maximum
function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

// 5. Find Minimum
function findMin(arr) {
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

// Example
let numbers = [10, 5, 8, 20, 3];
console.log("Max:", findMax(numbers));
console.log("Min:", findMin(numbers));


// 6. Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

// Example
console.log("Sum:", sumArray(numbers));


// 7. Filter Array (example: filter even numbers)
function filterArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) { // condition: even numbers
            result.push(arr[i]);
        }
    }

    return result;
}

// Example
console.log("Filtered (Even):", filterArray(numbers));



/***************************************
 * MATHEMATICAL FUNCTIONS
 ***************************************/

// 8. Factorial
function factorial(n) {
    if (n === 0 || n === 1) return 1;

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Example
console.log("Factorial:", factorial(5));


// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

// Example
console.log("Is Prime (7):", isPrime(7));
console.log("Is Prime (10):", isPrime(10));


// 10. Fibonacci Sequence
function fibonacci(n) {
    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence[i] = sequence[i - 1] + sequence[i - 2];
    }

    return sequence;
}

// Example
console.log("Fibonacci:", fibonacci(10));