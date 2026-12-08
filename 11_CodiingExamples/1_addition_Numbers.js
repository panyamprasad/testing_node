// Addition of TWo Numbers Using Normal & Arrow
// Normal Function
console.log(add(3,2));
function add(a,b){
    return a+b;
}

// Arrow Function
const add1 = (a,b) => a+b;
console.log(add1(5,7));


// Sum of Two Numbers
const arr = [2,4,5,7,9]
const target = 12;  

for(let i=0; i<arr.length; i++){
    for(let j=i+1; j<arr.length; j++){
        if(arr[i] + arr[j] === target){
            console.log(arr[i], arr[j]);
        }
    }
}

// Another way
let seen = new Set();
for(let val of arr){
    let result = target - val;

    if(seen.has(result)){
        console.log(result, val);
    }
    seen.add(val);
}

// Find the value index

function twoSum(arr, target){
    const map = new Map();

    for(let i=0; i<arr.length; i++){
        const value = target- arr[i];

        if(map.has(value)){
            return [map.get(value), i];
        }

        map.set(arr[i], i);
    }

    return[];
}

console.log(twoSum(arr, target));