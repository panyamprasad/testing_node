// ReverseString
let str = 'Vara Prasad';

// --- InBuild Method ---
let res = str.split('').reverse().join('');
console.log(res);
//---------------------------------------------------------

// --- For Loop ---
let str1 = 'Testing'
let result = '';
for(let i=str1.length-1; i>=0; i--){
    result += str1[i];
}
console.log(result);
//---------------------------------------------------------

// -- Reverse Word --
let str2 = 'Panyam Goud';
let target = str2.split(' ');
let result1 = '';
for(let i=target.length-1; i>=0; i--){
    result1 += target[i] + (target[i] === 0 ? ' ' : ' ');
}
console.log(result1);
//---------------------------------------------------------

// -- Remove the White Space
let str3 = 'Hello World';
let target1 = str3.split(' ');
let result2 = '';
for(let i=target1.length-1; i>=0; i--){
    result2 += target1[i];
}
console.log(result2);


// -- Remove Duplicate Form Word & Find Duplicates
let str4 = 'Programming';
let unique = [...new Set(str4)].join("");
console.log(unique)

// -- With out Set
let result3 = "";
let duplicate = [];
for(let val of str4){
    if(!result3.includes(val)){
        result3 += val;
    }else{
        duplicate.push(val);
    }
}
console.log(result3, duplicate[0]);
//---------------------------------------------------------

//-- Count Of characters
let str5 = "Programming";
let result4 = {};
for(let val of str5){
    result4[val] = result4[val] ? result4[val] + 1 : 1;
}
console.log(result4);

// -- Most frequently occurring character
for(let val of str5){
    result4[val] = result4[val] ? result4[val] + 1 : 1;
}
let count = [...new Set(str5)].sort((a,b) => result4[b] - result4[a]);
console.log(result4);
console.log(count[0]);

// -- Most frequently words
const str6 = "hello world hello test hello";
const words = str6.trim('').split(/\s+/)
let word = {};
for(let val of words){
    word[val] = word[val] ? word[val] + 1 : 1;
}
const wordCount = [...new Set(words)].sort((a,b) => word[b] - word[a]);
console.log(word);
console.log(wordCount[0]);

//---------------------------------------------------------

//-- Need to check array of palindrome
let arr = ["madam", "hello", "level", "world"];
let result5 = [];
for(let i=0; i<arr.length; i++){
    const str = arr[i];
    let reverse = '';

    for(let i=str.length-1; i>=0; i--){
        reverse += str[i];
    }
    
    if(reverse === str){
        result5.push(reverse);
    }
}result4
    console.log('Palindrome : '+ result5);
//---------------------------------------------------------

// Word Count
let string = "Vara Prasad Goud"
let val = string.trim('').split(/\s+/)
console.log(val.length);

//Longest Word
let string1 = "Hello World JavaScript"
let words1 = string1.split(' ');
let count1 = 0;
let longWord = '';
for(let i=0; i<words1.length; i++){
    if(words1[i].length > count1){
        count1 = words1[i].length;
        longWord = words1[i];
    }
}

console.log(longWord)

//---------------------------------------------------------

const str7 = 'My Name is Panyam VaraPrasad, And my village Name is Porumamilla'

let value = str7.split(" ");
let result6 = {};

for(let val of value){
    result6[val] = result6[val] ? result6[val] +1 : 1;
}

console.log(result6);

//--------------------------------------------------------

let strings = 'Hello World';

function getVowels(string){
    let vowels = '';

    for(let i=0; i<=string.length; i++){
        let letter = string[i];

        if(letter === 'a' || 
        letter === 'e' ||
        letter === 'i' || 
        letter === 'o' ||
        letter === 'u' 
        ){
            vowels += letter;
        }
    }

    return vowels;
}

console.log(getVowels(strings));

let vowlesWords = 'Hello Prasad This Is Porumamilla'
let vowles = ['a','e','i','o','u'];
let vowle ='';

for(let i=0; i<vowlesWords.length; i++){
    let letter = vowlesWords[i];
    if(vowles.includes(letter)){
        vowle += letter
    }
}

console.log(vowle)