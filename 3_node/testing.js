let arr = ["madam", "hello", "level", "world"];

let result = [];
for(let val of arr){
    let word = val;
    let reverse  = '';
    for(let i=word.length-1; i>=0; i--){
        reverse += word[i];
    }
    if(word === reverse){
        result.push(word);
    }
}

console.log(result);