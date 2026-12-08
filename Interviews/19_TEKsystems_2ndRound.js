//---> Project Explanation?
//---> Existing Roles & Daily activities? I mean team Handling & Individual Contribution?
//---> Code Review mainly what you will be focus?
//         - During the Code Reviews mainly I will focus on some standards like:
//          1. Code_Quality: Will check whether the code is clean, readable and maintain.
//          2. Functionality: Will check it will cover all the functionality senarios or not.
//          3. Error Handling: Will check whether proper error handling and validation implemented.
//          4. Performance: Will check is there any unnecessary DB or api calls or any unnecessary loops.
//          5. Security: Is there any hardcode credentials, url and authentication everything will check.
//          6. Reusability: Will see is there any duplicate code.
//          7. Unit_TestCases: Finally will check unit testcases whether it's cover positives and negatives.
//
//---> How you will get the full requirement information from Business?
//          1. In my project, we have a regular discussions with PO, to discuss new requirements.
//          2. Whenever we receive the new EPIC or stories, first we start understand the requirement and start anabasis,
//             if we have any further clarification will discuss with PO.
//          3. If he knows the information, he explain us or else add full information in story.
//          4. If he needs further business clarity, we will check business stakeholders and later he will update to us.
//
//---> Did you done any migration like API migration?
//       - I haven't worked directly in API migration. But I have worked on NodeJs version migration from NodeJs 16 to 22.
//       - During this process we follow the step by step approach.
//          1. First Understanding the existing functionality and business requirements and flow.
//          2. Checked the existing dependencies and their compatibility with nodeJs 22.
//          3. Then we started update the NodeJs runtime, dependencies and project configuration.
//          4. And We migrated the module system from commonJS to ES Module. Because of this we have updated the require
//             statements to import statements.
//          5. After completing this changes, we executed all the unit testcases, and validated all the APIs whether the functionality
//             is working properly or not.
//          6. Once everything is working we planned to deploy the code to local environments like QA & UAT.
//          7. Once it done we can good to go the Pre-Prod and Prod.
//
//---> What challenges did you face during Node.js 16 to 22 migration?
//          1. Mainly we faced the dependencies compatibility issues, some of the dependencies are not fully compatible for new version
//             so we can upgrade those packages.
//          2. Some of the business functionality facing issues due migration, so we debug and fix those code changes.
//          3. And we have modified some package.json configuration due to commonJs to ES module change.
//          4. And due to module change we have modified all the file import statements.
//
//---> Why did you migrate from CommonJS to ES Modules?
//          1. Both are two different module systems in NodeJs.
//          2. NodeJs we support both.
//          3. But based on project modernization and dependency compatibility will use the ES module.
//
//---> How do you handle the error handling and maintain type safety in TypeScript?
//          1. In Typescript we handle the the errors in two ways.
//                  - Root level exception handling
//                  - Application level exception handling
//          2. Coming to the root level we can use the try-catch block we can handle the exception and provide the structured info.
//          3. Application level we use the centralized mechanism, like Global Exception handling, using the exception filter will
//             implement the global exception handler.
//          4. Using this we can handle the unhandled exception, and give the structured info.
//          5. Coming to the type safety we can follow the different standards like:
//                  - Use the Interface and Type and define the structure objects.
//                  - Use the TypeGuard and validate the type of value of data.
//                  - Avoid the any, instead of use Unknown and maintain the type safety.
//
//---> Any challenging task did you face?
//
//---> If the UI sends 2000 records in a single JSON request, how should you handle it?
//      1. First I will check the request payload size. The Payload size is with in the supported limits, then the processing is simple.
//      2. We can handle it directly, validate it and dividing into multiple batches, and process the data to DB.
//      3. If the Processing is involve multiple external API calls or take more time, better to we can use the SQS for asynchronous 
//         processing.
//      4. Will return the JOB_ID immediately to UI then will process it background.
//      5. If the payload size is very large, we can use S3 to store the data and pass the S3 object key for the processing.
//          - Max payload size in Gateway - 10MB
//          - Max Payload size in Lambda syn - 6MB
//          - Max Payload size in Lambda Async - 1MB
//
//------------------------------------------------------------------------------------------------------

// --- 3rd Round ----

//---> What is difference between Var, Let, Const?
//---> What is Promises & async/await? Why use async/await in modern NodeJs?
//---> What is Http methods? and uses?
//---> What are status codes are there? What is the purpose?
//      - 200 : Success
//      - 201 : Created
//      - 400 : Bad Request
//      - 401 : UnAuthorized
//      - 403 : Forbidden Access
//      - 404 : Not Found
//      - 500 : Internal Sever Error
//
//---> What difference between any & unknown? Why unknown safer than any?
//---> What is interface in Typescript?
//---> What are the utility functions in TypeScript?
//
//---> What is Type Narrowing in typeScript?
//      - Type narrowing means identifying a specific data type form multiple possible types.
//      - First we use TypeGuard like TypeOf, InstanceOf, in Operator and Array.isArray() to check the actual Type.
//      - Based on condition, typeScript automatically narrow the type.
//
//---> What is decorators?
//      - Decorators are special functions.
//      - Using this we can add the extra functionality to functions, classes and services instead of loose existing logic.
//      - Use this for logging, authentication, authorization, caching purpose will use.
//      - Common decorators are using for Controllers, http methods like @Controller, @Get, @Post, @Injectable etc...
//
//---> What are the Generics?
//---> What is Union? What is symbol of keyboard?
//---> What is Restful API?
//      - Restful api is designed based on REST architectural principals.
//      - Using this we can make the communication between frontend and backend using the http protocols.
//      - It will use the standards http methods like GET, POST, PUT, PATCH and DELETE.
//      - REST follow the principals like client-server architecture, stateless communication, caching, Uniform interface etc.
//
//---> What is Etag in RestAPI?
//      - ETag is used to HTTP caching.
//      - When the client requests an API for the first time, api return the response along with ETag.
//      - For the next request the client send the ETag using the if-None-Match header.
//      - The server verify the ETag if the data has not changed, it will returns 304 not modified, Instead of
//        sending same response again.
//
//---> What is FunctionOverloading?
//      - Function Overloading means using the same function name, with different parameters or multiple params.
//      - In TypeScript we can define the multiple function signatures and provide the common implementation.
//      - It will helps us write reusable type safety functions.
