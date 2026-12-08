// Senarios Based questions like: Where you deploy the code which server
//      - We are using serverless architecture, so awa lambda run our code. AWS managed infrastructure.
//
// Micro Services advantages & DisAdvantages?
//      - Advantages: Easily development , deployment, scalability, flexibility, Error isolation
//      - DisAdvantages: Debugging, testing, Data management, High Infra Management
//
// How you handle the ER relationships in DynamoDB?
//      - DynamoDb doesn't support traditional relationships like Foreign Key, Joins like that.
//      - Generally we can use the Partition Keys and Sort Keys we can maintain the relations.
//      - For example One-to-Many relationship between a customer and orders.
//      - We can use the same Partition keys and will store multiple sort keys for different orders.
//
// How will find Memory leaks in Production? How you will fix?
//      - First I will verify the cloudwatch logs and metrics.
//      - Then I can identify the issue where the memory leak happen, I mean which lambda, where it's taking more memory.
//      - Is there any timeout issues due to the memory leak.
//      - Once we find the issue, try to fix this lambda, removing the global variable, remove the infinity loops and timers.
//      - Maintain the TTL and limits for caching like this we can handle the memory leaks.
//      - After fixing this we continuously monitor the lambda performance and maintain the alarms.

// What is NodeJs Event Loop?

// How you will handle the Scaling in NodeJs?
//      - To scale nodeJs, we can run multiple cpu processors using multiple cpu cors use the cluster or PM2.
//      - We can use the Redis to avoid repeated database calls.
//      - For CPU-Intensive calls we can use the worker threads. Instead of block main loop.
//      - Like this we can handle the scaling in NodeJs.

// What is Cluster?

// How you will do the authentication & authorization?

// When new user came how you will provide the permissions to the user?
//      - In a Node.js/NestJS backend, I would normally use RBAC (Role-Based Access Control) rather than assigning individual 
//        permissions manually to every new user.
//      - First user needs to register the system, then we assign the default role based on the business requirement.
//      - Each role have the predefined permissions.
//      - When user login first we perform the authentication & authorization then will provide the respected permissions.
//      - If permissions not there will throw 403 forbidden error.