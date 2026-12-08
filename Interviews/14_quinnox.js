//---> Your API receives 10,000 requests simultaneously. How will you handle them?
//      - If my API receives 10K requests simultaneously, first we make our application can handle multiple requests
//        without blocking event loop.
//      - I will use the following approaches:
//              1. Load Balancer: I will use Load balancer, and distribute the traffic across multiple application instances.
//              2. Horizontal Scaling: Based on traffic will increase the instances.
//              3. Auto Scaling: In AWS , will config the auto scaling, and add the more instances when traffic increases.
//              4. Caching: Will use the caching like Redis or any other cashing, to avoid the repeated DB or api calls.
//              5. Queue: If any operations will take more time, better to will use the SQS and handle asynchronously.
//              6. Rate Limiting: Configure proper Ratelimit and protect the downstream servers.
//              7. Monitoring: And will monitor the application performance using cloudWatch and metrics.
//      - So to combine these all approaches will increase the application performance ans scalability.

//---> How does Node.js handle 1,000 concurrent API requests?
//      - NodeJs handle the multiple concurrent requests using the event-driven, non-blocking architecture.
//      - When multiple requests came:
//              1. Node receive the requests through the event loop.
//              2. It will process the each request parallel.
//              3. If the request involves input operations like db calls, external api calls, node doesn't wait for response.
//              4. It will continue other incoming requests.
//              5. Once the input operations are complete, callback is ready it will coordinate with event loop and process the
//                 response to client.
//              6. Like this node can handle the multiple requests.

//---> Suddenly if the traffic is increase what should you will do?
//      -