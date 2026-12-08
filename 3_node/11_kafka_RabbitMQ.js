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

// Setup of Kafka: npm install kafkajs
import { Kafka } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['localhost:9092'],
});

const producer = kafka.producer();

await producer.connect();

await producer.send({
  topic: 'order-created',
  messages: [
    {
      key: 'order-101',
      value: JSON.stringify({
        orderId: '101',
        amount: 500
      })
    }
  ]
});

await producer.disconnect();

//------------------------------

import { Kafka } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'payment-service',
  brokers: ['localhost:9092'],
});

const consumer = kafka.consumer({
  groupId: 'payment-group'
});

await consumer.connect();

await consumer.subscribe({
  topic: 'order-created',
  fromBeginning: true
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const data = JSON.parse(message.value.toString());

    console.log('Received:', data);
  }
});

// Now the flow becomes:

// Order Service
//       |
//       | Producer
//       ↓
//    Kafka
//       |
//       | order-created topic
//       ↓
//    Consumer
//       |
//       ↓
// Payment Service
//-----------------------------------------


// For Example: Using RabbitMq install below package.
// npm install amqplib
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