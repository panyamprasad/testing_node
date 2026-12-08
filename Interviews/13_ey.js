//--> How will communicate two different services without sns/sqs and event driven? Should we implement this in NodeJs?
//      1. Yes. Even without AWS services like SNS and SQS, Node.js microservices can communicate with each other.
//      2. For synchronous communication, we can use REST APIs or gRPC. For example, the Order Service can call the 
//         Payment Service through a REST API and wait for the response.
//      3. For asynchronous communication, we can use message brokers such as RabbitMQ or Kafka. The Order Service can 
//         publish an event, and the Payment or Inventory Service can consume that event independently.
//      4. So the choice depends on the requirement. For simple request-response communication, I would use REST or gRPC. 
//         For asynchronous event-driven communication, I would use RabbitMQ or Kafka.

//--> what about Promises? Should we use this for service communication?
//      1. If we don't want to use AWS services for services communication, NodeJs service communicate through the
//         REST Apis and Promises or async/await.
//      2. For example service A trigger service B using REST API, it will return promises, and Nodejs handle it asynchronously.
//      3. Anyway this is not reliable asynchronous messaging because, if any service down will lose the request.
//      4. For reliable message communication we can use aws services like Kafka, RabbitMQ.

//--> RabbitMQ & Kafka there are not a AWS services how will use it in NodeJs?
//      1. RabbitMQ & Kafka these two are two different softwares, should we install and run ourself.
//      2. For example, we can run the RabbitMQ on a VM. Our nodeJs Services connect it using client library.
//      3. One service publish a message or event to Queue, other service consumes it and process asynchronously.
// For Example: Using RabbitMq install below package.
// npm install:
import amqp from amqplib;

const connection = await amqp.connect('amqp://localhost:5672');
const channel = await connection.createChannel();

await channel.assertQueue('orders');
channel.sendToQueue(
    'orders',
    Buffer.from(JSON.stringify({
        orderId: 101
    }))
);

// Another Node.js service can consume it:
channel.consume('orders', (message) => {
  const order = JSON.parse(message.content.toString());

  console.log('Received:', order);

  channel.ack(message);
});

// So the process like below:
// Order Service
//      |
//      | send message
//      ↓
// RabbitMQ
//      |
//      | message stored
//      ↓
// Notification Service

// So RabbitMQ supports event-driven communication. Kafka also supports event-driven architecture, 
// but Kafka is primarily designed as an event streaming platform, while RabbitMQ is primarily a message broker.


//--> How you will maintain compatible versions like authentication how you will handle this? What is your logic?

//--> What is gateway advantages? Should we handle the multiple retry mechanism in gateway level?
//      1. API Gateway is common entry point for the backend services, it will use for routing, authentication & authorization,
//         Ratelimit & throttling, caching, monitoring and security related controls.
//      2. For retries, api gateway is not a better approach, because due to multiple retries the application become slow and
//         downstream servers become more load.
//      3. For synchronous api's calls, normally will use controller level retry mechanism, timeout.
//      4. For asynchronous I will be prefer for SQS with lambda retries and DLQ.
// - So my approach is: Gateway for traffic and common API concerns; application for controlled synchronous retries; SQS/Lambda for reliable asynchronous retries.

//--> SOAP Transformation how you will do?
//      1. We are using the SOAP library for XML creation and parsing.
//      2. In IMS API receive the JSON format request, we use the SOAP then we convert XML and forward to SOAP service.
//      3. When we receive SOAP xml response, the library parses it, and we map the response to respective fields.

//--> What are the standards are using for monitoring and logging?
//      1. For Logging and monitoring we follow the structured observability approach.
//      2. For logging we use the structured format such as INFO, WARN, ERROR and DEBUG.
//      3. In logs we include useful information like timestamp, serviceName, requestID and error details. We can't include
//         sensitive information like passwords, account details like this.. if we want we can use the masking.
//      4. For monitoring commonly use AWS CloudWatch logs, metrics and Xray.
//      5. And we maintain the alarms, it will trigger the notification when we get any issues, like timeout, memory issues...
//
//      - In current IMS Project we are using the Pino for logging.
//      - In Local we are using the debug level, so we can logging more information.
//      - In PreProd and Prod we are using the info Level, so we are logging only important information.
//      - And we divided the logs based on response like
//           - 200 - info level
//           - 400 - warn level
//           - 500 - error level
//      - And we are hiding the sensitive information like password, account details like.

//--> Authorization types? What type you are using?

//--> If we have 10 APIs, we have the set of users, how will provide the permissions for users, few of the user access only some apis?
//      1. Basically use the RBAC, Role-Based-Access control.
//      2. During the user creation will assign the Role like ADMIN, Manager, User like that.
//      3. Each role we have the predefined permissions, and each API required specific permission.
//      4. When user call the api, 1st will authenticate and authorize the user, and based on the user Role permissions, will verity
//         the request, if permission exist will allow, otherwise throw 403 forbidden error.