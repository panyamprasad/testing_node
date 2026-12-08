//---> What is MicroService Architecture?
//      1. Microservice is a Architecture design pattern, here we can divide the large scale application into small
//         Independent services.
//      2. Each service handle the different feature and business functionality.
//      3. Every service we can develop independently, build independently and if we required we can use different 
//         technology also, and we use different database.
//      4. And coming to the communication between the services we can communicate two ways:
//              - synchronous communication : Http or REST APIs
//              - asynchronous communication : Use message or event based use SQS.
//      5. For example consider Employee Management Application.
//         We can divide into:
//              - User Service : Manage Employee details
//              - Authentication Service: Manage login and authentication
//              - Notification Service : Send emails and notification
//              - Payment
//              - Reports
//      6. like this we can divide and we can develop independently.
//
//      Advantages: Development, Deployment, Scalability, Flexibility, Error Isolation
//      DisAdvantages: Debugging Complex, Testing Complex, More Infra Management, And Transaction.


//---> How MicroServices are Communicating with each Other?
//      1. Synchronous Communication:
//              - One service directly calls to another services and wait for response.
//              - For Examples use the HTTP or REST API
//      2. Asynchronous Communication:
//              - Use this we can communicate the services thought the Event or message.
//              - And the other services execute it Independently based on event.
//              - Examples: AWS SQS, SNS or EventBridge.
//              - After employee registration is completed, based on the event the notification service send the 
//                notification to user.
//              - User service no need to wait for response.


//---> What happens if any service is down?
//      1. If any service is down it will not impact to other services.
//      2. We can handle this using:
//          - Proper error handling
//          - Retry Mechanisms
//          - Timeout configuration
//          - Circuit Baker Pattern
//          - Message Queues for asynchronous processing.
//          - And Monitoring and alerting.
//      3. For example Notification service is down, we can keep it in notification in SQS, and process it when the 
//         service is available.


//---> What is Circuit Baker Pattern?
//      1. Circuit baker pattern is design pattern.
//      2. Used the prevent the continuous calls to an unavailable service.
//      3. There are three different states will be there:
//              Close: It means requests are allows normally.
//              Open: Requests are blocked because the dependent service is failing.
//              Half Open: It will allow the few requests and check whether service is working or not.
//      4. Suppose User service calls the Payment service.
//      5. But Payment service is continuously failing. Instead of sending the request repeatedly, use Circuit will stop the request.
//      6. Use this we can protect the application.


//---> How do you handle the communication failures between MicroServices?
//      1. Will handle the communication failure based on the communication type.
//      2. For synchronous we can use proper timeout, error handling and retry mechanism.
//      3. For Asynchronous we can use message Queues such as SQS.
//      4. If Message not process after several attempts, will use the DLQ for further investigation.


//---> How do you handle data consistency in MicroServices?
//      1. In microservices different service can manage the different data.
//      2. Some time one business requirement involves multiple services.
//      3. In this time will use the Saga pattern, will manage those transactions.
//      4. For Example:
//              - Order Service creates an Order
//              - Payment Service do the Payment Process.
//              - Notification Service process the Notification etc...
//      5. If payment service fail unable to process the payment, we can use the Saga Pattern, will cancel the order.
//      6. And revert and update the what we have completed previously. It's nothing but revert mechanism.

//---> What is different between MicroServices & Monolithic Architecture?
//      - Monolithic:
//              - Monolithic is a single codebase.
//              - All features or modules implement in same repo.
//              - If anything want to change we have to build all the code.
//              - If any issues happen it will impact entire application.

//      - MicroService:
//              - Each and every module are independent.
//              - Any issue happen it will not impact other modules.
//              - We can Build independently.
//----------------------------------------------------------------------------------------------------------

// Migration And Modernization:
//      Migration:
//          - Migration means moving an existing application from one technology, platform, architecture or
//            environment to another.
//              1. Moving an application from old server to AWS.
//              2. Moving an application from NodeJS-16 to NodeJs 22
//              3. Moving Monolithic to MicroServices.
//          - Make sure during the migration the existing application continuously work without affect business operations.

//
//---> Do you have any experience in Migration or did you do any project?
//      1. Yes in my previous organization when I working with VCM project - Victory Capital Management.
//      2. I have worked on the migration, previously the project using NodeJs-16 version.
//      3. So we have migrated to NodeJs-22 version.
//      4. During this process first we have to understand the existing functionality, and identify the dependencies
//         What are using.
//      5. And we checked those dependencies are compatible with Node-22, and also we reviewed the nodeJs changes
//         and Identify the any unsupported features.
//      6. Then we upgraded the NodeJs version in local environment and updated the project configuration.
//      7. After that we installed the compatible dependency versions, and resolve if any issues happens during the upgrade.
//      8. And we validated all the unit testcases, integrations tests, and validated existing api's.
//      9. Once everything is working properly, we good to go the lower environments like QA, UAT.
//      10. After successful validation in lower env, then we process the changes to pre-prod and Prod.
//--------------------------------------------------------------------------------------------------------------------------

// 3. Dependency Upgrade and Compatibility Issues:
//
//---> What are dependencies in NodeJs?
//      - Dependencies means external packages or libraries.
//      - Use this in application to avoid writing everything from scratch.
//      - For Example:
//              - Express : to build REST APIs
//              - Axios : to make HTTP requests
//              - Prima : to communicate to database
//              - Mocha : For Unit TestCases
//              - AWS SDK : To communicate AWS services.

//---> What is a compatibility issue?
//      - Compatibility issue happens when the new version of package is not supporting to existing application code.
//      - So due to this updated the existing functionality may not work properly.
//      - We need to check the proper compatibility version then we fix on that issue.

//---> What will you do if an application breaks after upgrading a dependency?
//      - First we should check the logs, and Identify the which dependency is happening failure.
//      - Then check the package version before and after migration.
//      - And review the package release notes and changes.
//      - And check the conflicts, update the application code if any API is changed.
//      - Execute unit and integration tests.
//      - Validate the app in lower environment then push to PROD.

//---> What is the difference between package.json and package-lock.json?
//      - package.json contains the project dependencies and their version requirements.
//      - lock file contains the exact dependency versions installed, including the dependency tree.



