// How do you handle memory leaks?
//      1. Memory Leaks will happen when the unused objects or references.
//      2. Due to this Grabage collector unable to freezing memory.
//      3. The common senarios in NodeJs, Unnecessary Global Variables, Timers, infinity Loops and withOut limit and timer
//          caching the memory leaks will happens.
//      4. To handle the memory leaks we should monitor the application memory usage. It will continuously Increasing memory
//         I will check with lambda or function causing this issue.
//
//      Prod:
//          1. In Production will check the cloudwatch logs and metrics, then will identify the when memory leak will happen.
//          2. Then will use the Heap snapshots and Profiling tools for compare memory usage.
//          3. This helps which function and object are consuming the memory.
//          4. After identification will remove the unused object, and will use the some limits and ttl for caching.
//
//      - In Nodejs have the grabage collector, it will remove the unused objects and reference automatically, but
//        if somewhere we referring those it will not remove those.
//

// How do you handle third-party REST API failures?
//      1. When we integrate with third party REST api, I would prefer using Timeout, retry, and circuit breaker mechanisms.
//      2. First we should configure the proper timeout mechanisms, instead of waiting long time.
//      3. For temporary failures such as network issus, 500 errors we should we the retries, with limited retries like 2 or 3.
//      4. And External api or server continuously fail, we have to use the circuit breaker pattern. 
//          Using this after certain fails the circuit will open and it will temporarily stop sending the request.
//      5. After some time again we try to call the api, if it is working properly, we close the circuit and start executing normal.
//

// How would you design a scalable Node.js REST API?
//      1. To design the restApi, I would focus on both scalability, bestPractices and security.
//      2. Coming to the BestPractices and security:
//              - Always we use the HTTPS url, because it will encrypt the data before transformation.
//              - And will use proper HTTP methods.
//              - Use the proper statusCodes. and maintain proper format of Input and output
//      3. For Security will use the authentication & authorization.
//      4. For Scaling:
//              - Use the async/await functions.
//              - Maintain the layers instead of writing same code.
//              - Use the caching
//              - Optimize the database queries: It means we should use the Index, Pagination.
//              - Use the Cluster it will create multiple cpu processes using multiple CPU cors.
//      5. Finally, I would implement proper logging, monitoring, error handling and health check.
//      6. Like this we implement the Scalable Rest API'S.
//

// How would you structure a large Node.js project?
//      1. For Large scale applications we should use the Moduler or feature-based structure format.
//      2. Instead of maintain the all features in one place, we can maintain separate module for every feature.
//      3. Every module contains Controllers, Services, Repository like that.
//      4. For Common code we can maintain the utility functions.
//      4. Controller contains Routing, Services-Business Logic, Repository- Database or external api, utilities-common code.
//

//---- Very common senior-level scenarios ----
// 1. Problem
//    ↓
// 2. Impact
//    ↓
// 3. Immediate Solution
//    ↓
// 4. Root Cause
//    ↓
// 5. Permanent Fix
//    ↓
// 6. Prevention / Monitoring

// Scenario 1:

// "Your Node.js API suddenly receives 1 million requests. There is no SQS currently. What will you do?"

//  1. If the api suddenly increase the traffic, First I will stabilize the system, Instead of increase the concurrency without
//     finding any issue.
//  2. First I have to check the cloudWatch metrics and see what happening: Like Lambda Invocations, Concurrency, throttling, timeout, 
//     any memory issues and check where the bottleneck is.
//  3. Then I will verify downstream services like DB or external apis is there any blockage.
//  4. If the system is overloaded, will use the gateway configure the throttling and rate limit will control the traffic and
//     protect downstream services.
//  5. If lambda it self blockage, downstream services handle more traffic, we increase the concurrency carefully. We can't 
//     Increase blindly because it will overload the database or other dependencies.
//  6. At the same time will inform team to monitor system until the traffic came back to normal.
//  7. After system stable, will start analysis why suddenly came high traffic, if we required we can do the SQS configuration
//     or we can increase the concurrency instead of face same problem in feature.

// Scenario 2:

// "An external API takes 30 seconds to respond. Your API is waiting for it. How will you design this?"
//  1. When we trigger any external api, will use the asynchronous calls, nodeJs doesn't block the main thread, during external
//     api response.
//  2. If external api normal response 5 sec but suddenly it's take 30 sec, better to we can configure the proper timeout like
//     5 to 20 seconds instead of waiting long time.
//  3. If the timeout happen, we can return appropriate timeout response.
//  4. If it is any temporary issues we can handle the retry mechanism, but we can't retry continually it will put load to external 
//     api.
//  5. If the external api consistently failing better to will use circuit breaker, it will temporary stop calls unhealthy api.
//  6. And will check the cloudwatch logs, verify the issue, whether it is our api or external api issue, if we have the control to
//     external api will fix it, otherwise will coordinate to external server.

// Scenario 3:

// "A CPU-intensive image-processing operation blocks your Node.js API. How will you fix it?"
//  1. Normally for cpu intensive tasks or image processing and pdf generations task better to we can use the worker thread.
//  2. Because it will block the event loop, that why we can use the worker thread to overcome this issue.
//  3. For example if it is asynchronous operations if our application architecture support better to we can use SQS.
//  4. And finally we can monitor the CloudWatch logs, metrics, cpu Usage, and worker utilization, these all are confirm the main
//     API is not blocked.

// Scenario 4:

// "Two requests arrive at exactly the same time and update the same user. How will you prevent inconsistent data?"
//  1. If two requests are came same time to update the data in Database. 
//  2. We can use the conditional update, and will check the data version before update, if we have the latest version, will skip
//     update process otherwise will update.

// Scenario 5:

// "Your microservice processes the same message twice. How will you make the operation idempotent?"
//  1. When processing the same message twice, before delivery we can use the idempotency, will check the message delivery.
//  2. Each message will have the unique messageID or notificationID, before processing will check whether the Id is already
//     processed or not.
//  3. If exist will skip the process, otherwise will process the message and store it in DB.
//  4. And will use the conditional Insert, and will insert the record in DB.

// Scenario 6:

// "Service A successfully completes, but Service B fails. How will you handle the partial failure?"
//  1. First I would understand the both services are Independent of else same business process.
//  2. And for temporary failures we can use the retry mechanism, and try to get the response from the service.
//  3. Or any continuous failures better to we can use the circuit barker pattern, and it will stop the process instead
//     of calling unhealthy apis.
//  4. If service A and B or same business transaction, I would use the Saga pattern because both services are same business,
//     and both are using different databases, so using the distributed transaction we can rollback the process.
//  5. But in NodeJs we can use Promises.all or allSettled, when we have the independent service calls, but it doesn't 
//     handle rollback between microservices.

// Scenario 7:

// "Your Node.js application memory increases continuously after running for several hours. How will you investigate?"
//  1. So the memory is continuously increases means first we should Identify the where the issue is happening.
//  2. We have to verity the cloudwatch metrics and heap snapshots, because it will give information where the issue happening.
//  3. Normally memory increase happens due to the Global variables, Infinity loops and timers and Caching.
//  4. And some time instead of stream should we upload the large files that time also memory increase.
//  5. After finding the issue using cloudwatch and snapshots we can avoid the global variables, terminate the loops and timers,
//     maintain the limit and ttl for caching like the we can overcome the memory issues.
//  6. After that we should monitor the memory over time. Better to maintain alarms.

// Scenario 8:

// "Your API latency increases from 100 ms to 5 seconds in production. What will you check first?"

//  1. first will check the cloudwatch logs and metrics.
//  2. Identify the issue where the bottleneck is happen. like is there any lambda invocations, timeout issue or memory issue or
//     any downstream services like db or external api issue.
//  3. If any downstream server have bottleneck better to optimize database queries, any external issue communicate external 
//     service team.
//  4. In lambda it self I would check any cpu intensive task blocking the code like file processing, heavy calculations,
//     Infinity loops or timers.
//  5. Based on the issue we can fix the bottleneck, and continue to monitor the API performance.