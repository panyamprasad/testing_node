// Find Largest Number
const arr = [32,45,23,4,54,23,43,64, 56]
const max = Math.max(...arr);
const min = Math.min(...arr);
console.log(max);
console.log(min);

// For Loop
let largest = arr[0]; // Assume the first element is the largest
let smallest = arr[0]; // Assume the first element is the smallest
let secondLarge =  arr[0]; // Assume the first element is the secondLargest
let secondSmallest = arr[0];
for(let i=0; i<arr.length; i++){ 
    if(arr[i] > largest){ // Compare with each element with first element 
        secondLarge = largest;
        largest = arr[i];
    }else if(arr[i] > secondLarge && arr[i] < largest){ // Compare with each element with first element & second element
        secondLarge = arr[i];
    }else if(arr[i] < smallest){ // Compare with each element with smallest element 
        secondSmallest = smallest;
        smallest = arr[i];
    }else if(arr[i] < secondSmallest && arr[i] > smallest){
        secondSmallest = arr[i];
    }
}
console.log(largest);
console.log(smallest);
console.log(secondLarge);
console.log(secondSmallest);

//Another way
const sorting = [...new Set(arr)].sort((a,b) => a - b);
console.log('Largest : '+ sorting[sorting.length-1]);
console.log('SecondLarge :' + sorting[sorting.length-2]);
console.log('Smallest : '+ sorting[0]);
console.log('SecondSmall :'+ sorting[1]);


//-------------------------------------------------------------

// Remove the duplicates from array.
let array = [1,2,3,2,3,1,3,4,3,4,5,4,5,6,4,6]       
let uniqueArray = [...new Set(array)];
console.log(uniqueArray);

//Loop
let unique = [];
let duplicates = [];
for(let i=0; i< array.length;i++){
    if(!unique.includes(array[i])){
        unique.push(array[i]);
    }else{
        duplicates.push(array[i]);
    }
}
console.log(unique);
console.log([...new Set(duplicates)]);


// Using Closure
function removeDuplicate(){
    let seen = new Set();
    return function(arr){
        let result = [];
        for(let val of arr){
            if(!seen.has(val)){
                seen.add(val);
                result.push(val);
            }
        }
        return result;
    }
}
const testing = removeDuplicate();
console.log('Using Closure: ' + testing([1,2,3,2,3,1,3,4,3,4,5,4,5,6,4,6]));

//-------------------------------------------------------------------------------------

// Remove Duplicates from array and sort based on the val count
const array1 = [1, 2, 3, 2, 1, 3, 4, 5, 3, 4, 3, 2, 3]
let result1 = {};

for(let val of array1){
    result1[val] = result1[val] ? result1[val] + 1 : 1;
}
// build Method Sort
let finalRes = [...new Set(array1)].sort((a,b) => result1[b] - result1[a])

// Using Loop
let unique1 = [...new Set(array1)];
for(let i=0; i<unique1.length-1; i++){
    for(let j=0; j<unique1.length-i-1; j++){
        if(result1[unique1[j]] < result1[unique1[j+1]]){
            let val = unique1[j];
            unique1[j] = unique1[j+1];
            unique1[j+1] = val;
        }
    }
}
console.log(result1);
console.log('Using Set : ' +finalRes);
console.log('Using Loop : ' + unique1)

//-------------------------------------------------------------------------------------

// Flatten Array
const array2 = [1,2,3,[4,[5], [6,7]]]
function flattenArray(array2){
    let result2 = [];
    for(let val of array2){
        if(Array.isArray(val)){
            result2.push(...flattenArray(val));
        }else{
            result2.push(val);
        }
    }
    return result2;
}
console.log(flattenArray(array2));

//-------------------------------------------------------------------------------------

// Find the Palindrome Number between 100 to 200

let palindrome = [];
for(let i=100; i<=200; i++){
    let val = String(i);
    let reverse = '';
    for(let i=val.length-1; i>=0; i--){
        reverse += val[i];
    }
    if(reverse === val){
        palindrome.push(val);
    }
}
console.log('Palindrome : ' + palindrome)

//-------------------------------------------------------------------------------------

// Find the prime Number between the 100 to 200
const primeNum = [];
for(let num=100; num<=200; num++){
    let isPrime = true;
    for(let i=2; i<num; i++){
        if(num % i === 0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        primeNum.push(num)
    }
}
console.log(primeNum);

//-------------------------------------------------------------------------------------

// Find Missing Number
let arrValue = [1,2,3,5];
let n = arrValue.length + 1;
let expectedValue = (n * (n+1))/2;
let OriginalValue = arrValue.reduce((a,b) => a+b);
let missing = expectedValue - OriginalValue;
console.log(missing);

// Another way
let result = [1,2,3,4,5].filter(num => !arrValue.includes(num));
console.log(result);

// Another way
let target = arrValue[0];
for(let i=1; i<=5; i++){
    if(!arrValue.includes(i)){
        console.log(i);
    }
}

//------------------------------------------------------------------------------

// Factorial Of Number  
function factorial(n){
    if(n === 0 || n === 1){
        return 1;
    }else{
        return n * factorial(n-1);
    }
}
console.log(factorial(5));

//------------------------------------------------------------------------------

// Fibonacci Series
function fibonacci(n){
    let a = 0;
    let b = 1;
    let result;
    for(let i=0; i<=n; i++){
        console.log(a);
        result = a+b;
        a = b;
        b = result;
    }
    return a;
}
console.log(fibonacci(5));

//------------------------------------------------------------------------------

// FizzBuzz
function fizzBuzz(n) {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}
fizzBuzz(15); // Output: 1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz

//------------------------------------------------------------------------------

    // Asked find the local minimum values:
    const arr1 = [12,2,3,4,5,7,6,9,8,10];

for(let i=0; i<arr1.length; i++){
    if(arr1[i] < arr1[i-1] && arr1[i] < arr1[i+1]){
        console.log('Local Minimum : ', arr1[i]);
    }
}

//------------------------------------------------------------------------------

// What is the output:
let a = [1,2,3,4];
let b = a;

a.pop() 
b.pop()

console.log(a,b);

// Here pop means remove the last value.
// So a assign to the b. So a and b both are same array.
// When we do the a.pop() remove 4.
// When we do the b.pop() remove 3
// output is [1,2] [1,2]