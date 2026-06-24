//Write a function that can be used to merge an original array with a new array while avoiding duplicate elements.

// function mergeArrayUnique(original, newElements) {
//     // Create a new array that combines the original and new elements
//     const combinedArray = [...original, ...newElements];
//     // Use a Set to filter out duplicate elements
//     const uniqueArray = [...new Set(combinedArray)];
//     return uniqueArray;
// }

function mergeArrayUnique(original, newElements) {
    // Create a new array that combines the original and new elements
    const combinedArray = [...original, ...newElements];
    //we need to do without set method 
    // Create an empty array to hold unique elements
    const uniqueArray = [];
    // Iterate through the combined array
    for (let i = 0; i < combinedArray.length; i++) {
        // Check if the element is not already in the unique array
        if (!uniqueArray.includes(combinedArray[i])) {
            // If not, add it to the unique array
            uniqueArray.push(combinedArray[i]);
        }
    }
    return uniqueArray;
}

// Example usage:
const originalArray = [1, 2, 3, 4, 5];
const newArray = [4, 5, 6, 7, 8];
const mergedArray = mergeArrayUnique(originalArray, newArray);
console.log(mergedArray); // Output: [1, 2, 3, 4, 5, 6, 7, 8]