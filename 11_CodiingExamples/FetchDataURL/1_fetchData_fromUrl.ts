//  Fetch data from a URL, and form the response what you will do using the typeScript? 
//  URl: (https://jsonplaceholder.typicode.com/users)
//      1. Always use the interface for response modules.
// 		2. fetch the data using async/await
// 		3. Use the type-safe operations intend of any[].
// 		4. It helps catch the errors at compile time.

interface User {
    id: number;
    name: string;
    email: String;
}

let url = "https://jsonplaceholder.typicode.com/users";

async function getUsers(): Promise<User[]> {
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error('HTTP error! status: ' + response.status);
        }
        const users : User[] = await response.json();
        return users;
    }catch(err){
        console.error("Error fetching users:", err);
        throw err;
    }
}

getUsers()
    .then(users => {
        console.log("Fetched users:", users);
    })
    .catch(err => {
        console.error("Failed to fetch users:", err);
    });


// For Compilation 1st convert file to JS using tsc command: tsc 4_fetchData_fromUrl.ts 
// Then run the JS file using node command: node 4_fetchData_fromUrl.js
