// Find the largest element in an array.

// let arr = [62,26,2,525,52,2,5,212,5,52]

// let largest = arr[0]

// for( let i = 0; i < arr.length; i++){
//     if(arr[i] > largest){
//         largest = arr[i]
//     }
// }

// console.log(largest)

// Find the second-largest element.


// let arr = [62, 26, 2, 525, 52, 2, 5, 212, 5, 52]

// let secondLargest = null

// for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//         if (arr[i] < arr[j]) {
//             let temp = arr[i]

//             arr[i] = arr[j]

//             arr[j] = temp
//         }
//     }
// }

// console.log(arr[1])


// Reverse an array.

// let arr = [62, 26, 2, 525, 52, 2, 5, 212, 5, 52]

// let newArr = []

// for(let i = arr.length-1; i >= 0; i--){
//     newArr.push(arr[i])
// }

// console.log(newArr)

// Find the smallest element.

// let arr = [62, 26, 2, 525, 52, 2,1, 5, 212, 5, 52]

// let smallest = arr[0]

// for(let i = 0; i < arr.length;i++){
//     if(arr[i] < smallest){
//         smallest = arr[i]
//     }
// }

// console.log(smallest)

// Remove duplicates from an array.

// let arr = [62, 26, 2, 525, 52, 2,1, 5, 212, 5, 52]

// let newArr = []
// let duplicates = []

// for(let i = 0 ; i < arr.length; i++){
//     let isDuplicate = false

//     for(let j = 0; j < newArr.length; j++){
//         if(arr[i] == newArr[j] ){

//             duplicates.push(arr[i])

//             isDuplicate = true
//             break
//     }
// }
//     if(!isDuplicate){
//         newArr.push(arr[i])
//     }

    
// }

// console.log(newArr)
// console.log(duplicates)



// Find the missing number.

// let arr = [1,2,3,5,6]

// let total = null
// let sum = null

// let n = arr.length+1

// for(let i = 0 ; i <= n; i++){
//     total += i
// }


// for(let j = 0; j < arr.length; j++){
//     sum += arr[j]
// }

// console.log(total - sum)

// Move all zeros to the end.

// let arr = [12,4,5,4,0,55,0,45,0]



// for(let i = 0; i < arr.length ; i++){
//     for(let j = i+1 ; j < arr.length; j++){
//         if(arr[i] <= arr[j]){
//             let temp = arr[i]

//             arr[i] = arr[j]
//             arr[j] = temp
//         }
//     }
// }

// console.log(arr)

// Find the frequency of each element.

// let arr = [1,1,4,5,2,54,5]

// let result = {}

// for(let i = 0; i < arr.length; i++){

//     let num = arr[i]

//     if(result[num]){
//         result[num]++
//     }
//     else{
//         result[num] = 1
//     }
// }

// console.log(result)


// Find duplicate elements.

// let arr = [1,1,4,5,2,54,5]

// let duplicate = []
// let result = []

// for(let i = 0; i < arr.length; i++){

//     let isDuplicate = false

//     for(let j = 0; j < result.length; j++){
//         if(arr[i] == result[j]){
//             duplicate.push(arr[i])

//             isDuplicate = true
//             break
//         }
//     }

//     if(!isDuplicate){
//         result.push(arr[i])
//     }
// }

// console.log(duplicate)
// console.log(result)

// let arr = [1, 4, 5, 6, 2, 9];

// let k = 2;

// for (let i = 0; i < k; i++) {
//     let last = arr.pop();
//     arr.unshift(last);
// }

// console.log(arr);