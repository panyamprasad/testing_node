// ---> 1. What are the tools you required if you implement any project and how you do the implementation.
// 		1. First, I will gather the requirements from the client and understand the project scope.
//      2. Then I will design the architecture of the project using diagrams like flowcharts, ER diagrams, etc.
//      3. After that I will choose the technology stack based on the project requirements, scalability, and budget.
//      4. Then I will set up the development environment using tools like 
// 				- IDE (VSCode), 
// 				- version control (Git), 
// 				- project management tools (Jira, Trello).
// 		5. Then for development part will use the AWS services like aws lambda for running code, api gateway for routing, dynamoDB for data store, s3 for documents and images store, SNS/SQS for notification and async operations and cognito for authentication.
// 		6. Like this use the aws services for development.
// 		7. Using the postman for testing.
// 		8. And using the mocha and chai for writing the testcases. And use the Sonarqube for check the quality gate.
// 		9. And for deployment we can use the ci-cd or AWS SDK.
// 		10. Finally , for monitor and debugging purpose we can use the cloudWatch logs.
// 		Like this we can use the tools and frameworks to implement the project.
//      --------------------------------------------------------------------------------
// ---> 2. Gave one url and ask me to write the code to fetch the data, and form the response what you will do using the typeScript? URl: (https://jsonplaceholder.typicode.com/users)
// 		1. Always use the interface for response modules.
// 		2. fetch the data using async/await
// 		3. Use the type-safe operations intend of any[].
// 		4. It helps catch the errors at compile time.
// 		5. Ex:
// 		Response: 
const data = [
	{
		"id": 1,
		"name": "Leanne Graham",
		"username": "Bret",
		"email": "Sincere@april.biz",
	}
]
// 		We can create the interfaces like below:
interface User {
	id: number;
	name: string;
	userName: String;
	email: String;
}

//		Fetch Data using Async/Await
async function gerUsers(): Promise<User[]> {
	try {
		const res = await fetch('https://jsonplaceholder.typicode.com/users');

		if (!res.ok) {
			throw new Error('Error');
		}
		const users: User[] = await res.json();
		return users;
	} catch (err) {
		console.log(err);
		throw err;
	}
}

interface UserData {
	id: number;
	name: string;
	email: String;
}

// Fetch the data and return only id, name and email.
async function getUsers(): Promise<UserData[]> {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users: User[] = await response.json();

        return users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email
        }));

    } catch (error) {
        console.error("Failed to fetch users:", error);
        throw error;
    }
}

//      ---------------------------------------------------------------------------------

// ---> 3. Self introduction.
// ---> 4. What is event loop in nodeJs.

//      ---------------------------------------------------------------------------------

// ---> 5. What are the strategies you can use to improve the performance?
// 			1. Use Asynchronous code like Promises, async/await.
// 			2. Maintain the layers.
// 			3. Minimize the middlewares: only load what we need.
// 			4. Use caching(In-memory or Redis).
// 			5. Use the streams for largeData.
// 			6. And infrastructure side we can use the clustering for handling multiple tasks.
