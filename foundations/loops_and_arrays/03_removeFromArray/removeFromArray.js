// This below is what I'd call a brute force method
// I wanted to avoid using brute force but I couldn't come up with a creative solution
// const removeFromArray = function(arr, ...args) {
//     for (let item of args) {
//         for (let i = 0; i < arr.length; i++) {
//             if (item === arr[i]) {
//                 arr.splice(i, 1);
//                 i--
//             }
//         }
//     }
//     return arr
// };

// For reference, here is the creative solution
const removeFromArray = function(arr, ...args) {
    return arr.filter(item => !(args.includes(item)))
}

// Heres how it works, we're returning the input array acted upon by filter
// The filter has a callback function that returns true or false, if false the item is filtered out
// We define the callback function inline with =>
// The function returns false if the item is included in the rest parameter array args
// Thus if an item in arr is also in args, it is filtered out of arr
// How the fuck do you come up with that

// Do not edit below this line
module.exports = removeFromArray;
