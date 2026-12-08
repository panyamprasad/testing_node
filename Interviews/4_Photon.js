//---> 1. How many project do you worked in microservice?
//---> 2. What is microservices?
//---> 3. What is Radis
//---> 4. Api Gateway
//---> 5. Lambda & Advantages
//---> 6. DynamoDB
//---> 7. S3 and uses
//---> 8. SNS & SQS
//---> 9. How configure gateway and Lambda and sns topics
//---> 10. Pre-signed Url
//---> 11. Git Stash & Git Rebase
//---> 12. What is Hoisting
//---> 13. What is Cluster
// "In Node.js, by default, JavaScript runs on a single main thread. If our server has multiple CPU cores, we can use the Cluster module to create multiple worker processes.

// The primary process manages these workers, and each worker handles incoming requests. All workers can share the same server port.

// If one worker crashes, we can restart it from the primary process. This helps us utilize multiple CPU cores and improve application scalability."
//---> 14. What is Closure
//---> 15. What is Promise
//---> 16. CI-CD experience
//---> 17. How will genarate Security JWT tokens
//---> 18. Gave one array remove duplicates and do the sorting [21,1,2,13,21,22,1,1,2,21,24,3,22]
function removeDuplicates(arr) {
    let unique = [];
    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
    }

    for (let i = 0; i < unique.length; i++) {
        for (let j = 0; j < unique.length - 1 - i; j++) {
            if (unique[j] > unique[j + 1]) {
                let val = unique[j];
                unique[j] = unique[j+1];
                unique[j+1] = val;
            }
        }
    }
    return unique;
}
console.log(removeDuplicates([21, 1, 2, 13, 21, 22, 1, 1, 2, 21, 24, 3, 22]))

// -------------------------------------------------------------------------------

//---> What is Event loop?
//---> What is Gateway?
//---> After User login to account after complete the authentication how the profile details will come?
//---> How will increase the Performance of REST API's?
//---> How you will prevent the duplicate orders, when user order same order twice?
//---> 

//---> let words = ["eat","tea","tan","ate","nat","bat"]
// Output:
// [
// ["eat","tea","ate"],
// ["tan","nat"],
// ["bat"]
// ]

function getValues(words){
    const map = new Map();

    for(let word of words){
        const val = word.split('').sort().join('');

        if(!map.has(val)){
            map.set(val, []);
        }

        map.get(val).push(word);
    }

    return Array.from(map.values());
}

console.log(getValues(words));

// ------------------------------------------------------------------------------

// What is the output?

console.log("A");

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

Promise.resolve()
  .then(() => console.log("C"))
  .then(() => console.log("D"));

console.log("E");

// ------------------------------------------------------------------------------
// What is the output?
const obj = {
  name: "John",
  getName() {
    return this.name;
  }
};
 
const fn = obj.getName;
 
console.log(fn());
console.log(obj.getName());

// Here we are assign the function to another variable.
// We are copying only function reference not an object.
// So when we call fn directly, Javascript doesn't now, the function is coming form obj.
// So it's giving undefined.
