//---> What is REST API?
//      1. REST means Representational State Transfer.
//      2. Using this we can communicate two application though the HTTP.
//      3. Use this we can communicate frontend to backend.

//---> What is Difference between REST and RESTful API?
//      REST:
//          - REST is an architectural style that defines rules for designing api's.
//          - An API that follow the REST principals is called RESTful API.
//          - For example using Proper HTTP methods, resource-based urls.

//---> What are the important principals in REST API?
//      1. client-Server: FrontEnd and Backend work independently.
//      2. Stateless: Every request should contains the information to process the request.
//      3. Cacheable: Response should be cached when appropriate.
//      4. Layered System: The client doesn't need to know the internal server architecture.

//---> What are the status codes?
//      - HTTP status codes tell the client whether the API is success or failure.
//      - There are different types of status codes are there:
//          - 200 - Ok - Retrieved success response.
//          - 201 - Created - Created new resource.
//          - 204 - No content
//          - 400 - Bad request
//          - 401 - Unauthorized
//          - 403 - Forbidden
//          - 404 - Not Found
//          - 409 - Conflict
//          - 500 - Internal Server Error

//---> What are the best practices for designing REST APIs?
//      - To design REST API's always we use the resource based URL's.
//      - Use the proper HTTP methods.
//      - Maintain the versioning.
//      - Use the Proper status codes.
//      - Maintain the proper request and response format.
//      - Coming to the security always will use the authentication & authorization.
//      - Send the request using HTTPs, because it will encrypt the data before transformation.
//      - Do the request validation.
//      - Maintain proper CORS configuration, it will provide access only valid domains.
//      - And if we try to get large datasets better to maintain the pagination.
//      - Along with this we should maintain the documentation and swagger collection.

//---> What is API Versioning?
//      - API Versioning is introduce the new feature without break the existing clients.
//      - For example if we have the one API V1, now we introduce the new properties and change the response structure.
//      - Instead of loos existing API, will maintain the versions like v1,v2 like that.

//---> What is Pagination?
//      - Pagination is nothing but we can fetch the large amount of data into chunks.
//      - It will improve the API Performance, and reduce the load to db or external services.
//      - Each request we can pass the limit like 10, 20 ,50 like that.
//      - After subsequent request we can pass the last evaluation key they we continue to fetch the data.

//---> What is filtering & Sorting?
//      - Filtering: Fetch the records based on the conditions.
//      - Sorting: Sort means we can get the records like ascending or descending order.

//---> What is CORS?
//      - CORS means Cors-Origin Resource sharing.

//      - It is browser security mechanism, it will controls whether a frontend application from one region
//        can access another region.
//      - Without CORS permission backend can't allow the request.

//---> What is different between Path params & Query Params?
//      - Path params identify the specific resources.
//      - Query params are used to filtering, sorting, searching purpose will use.

//---> How much payload size should we send through an API?
//      - Generally there is no fixed size of payload in REST APIs. It's depends of applications, configuration.
//      - Normally we should keep payload size as small as possible.
//      - We try to keep payload size in both request and response as in KB's.
//      - small payload : 1 - 10kb
//      - Normal Payload: 10- 100kb
//      - Large Payload: 100 - 1 Mb
//      - Very large better to we can store it in S3.

//---> Different approaches to handle the large payloads:
//      - Approach 1: Streaming:
//              - Streaming means process the data chunk by chunk instead of loading the complete file into memory.
//              - Receive the file as a stream.
//              - Read a small chunk at a time.
//              - Process each chunk
//              - Validate the records.
//              - Store the data in the database in batches.

//      - Approach 2: Batch Processing:
//              - Suppose the frontend sends 50K employee records.
//              - Instead of inserting all records in a single database operation, 
//                we can divide them into batches.
//              - For example:
//                      - Total records: 50K
//                      - Batch size: 1000
//                      - Number of batches: 50
//              - Then we can process one batch at a time.
//              - It will reduce the database load, avoid large database operations.

//      - Approach 3: Background Processing using AWS SQS:
//              - Suppose an API receives 100,000 employee records and processing taking long time.
//              - We should not keep the HTTP request waiting until everything is completed.
//              - We can use asynchronous processing.
//              - It means frontend send a request to the backend.
//              - Backend validate the request.
//              - Backend store the file to s3.
//              - Then we can send s3 file reference to SQS.
//              - Then Lambda reads and process the file in batches.
//              - Processing results and store in Database.
//              - Here user should not wait for completing the process, api can immediately return.
