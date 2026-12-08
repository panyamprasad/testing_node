//  1. What is different between any , unknown and never?
//  2. What is different between Interface and Type?
//  3. What are the Generics in typeScript?
//  4. What are the TypeGuard in typeScript?
//      - TypeGuard in TypeScript is used to check the type of a variable and narrow it to a specific type.
//      - We commonly used typeof, Instanceof, in, and custom type guard functions to check the type of a variable.
//      - For example, if we have a variable of type any, we can use typeof to check if it is a string or number and then 
//        narrow it down to that specific type.
//  5. What is event_loop in JavaScript?
//  6. What is Cloud Start?
//  7. How will fetch the data from DynamoDB?
//  8. What is different between the put & patch?
//      - PUT: Replaces the entire resource
//      - PATCH: Update only specific property of resource.
//  9. What is the JWT?
//  10. How to handle the distributed transactions in microServices? Example of Ecommarce application?
//  11. How to store the file to S3? If the user upload from UI, what is process how will handle it?
//  12. What is the S3?
//  13. What is Event_Emitter?
//      - EventEmitter is in-build feature in Nodejs.
//      - Use this we can build the event-driven communication within an application.
//      - We register the listeners using on() method, and trigger the event using emit() method.
//      - In real projects for example, when an order is created, we can trigger the event to send Emails or SMS.
//      - It will keep the code simple and separate different tasks.
//      - So EventEmitter works within the same nodeJs application.
//      - For communication between the different services will use AWS SNS & SQS.

//  14. What are the Step_Functions?
//      - Step-Functions is one of the AWS service.
//      - Using to manage and control the business execution flow in multiple steps.
//      - It will control which task execute first, what tasks are run at the same time, what happen if anything fails.
//      - Advantages:
//          - It will handle the workflow management.
//          - Execute the parallel executions.
//          - Error Handling: If anything fail do the retry mechanism.
//          - Easy monitoring: It means which task success, which step fail or inprogress.
//          - AWS Integration: It will work with multiple AWS Services like SNS SQS, DynamoDB etc..
//          - Conditional Execution: Based on result will execute remain function flow.
//
//      - DisAdvantages:
//          - Additional Cost: It will charge extra cost for this service.
//          - More complex: Small applications no need this.
//          - AWS dependency.
//          - Execution limits.
//          - Debugging: It includes multiple services, it will take time for investigation.

//  Asked one problem for solving purpose.
// Suppose you have a list of asynchronous tasks, and each task returns a Promise. I want you to execute all these tasks, but I don't want all of them running at the same time.
// For example, if I have 10 tasks and the concurrency limit is 3, only 3 tasks should be running at any given time. As soon as one task finishes, another task can start.
// The function should wait until all tasks are completed and return their results in the same order as the original tasks.
// How would you implement this in TypeScript?
 
async function processTasks<T>(
  tasks: (() => Promise<T>)[],
  concurrency: number
): Promise<T[]> {
  // implement
}
 
// Requirements
// Execute at most concurrency tasks simultaneously.
// Preserve the original order of results.
// If one task fails, continue processing the remaining tasks.
// Return both successful results and errors.
// Do not use external libraries.
// Assume there could be 100,000 tasks, so avoid creating unnecessary promises/workers

//Output:
// [
//   { status: "fulfilled", value: "Task 1 success" },
//   { status: "rejected", reason: "Task 2 failed" },
//   { status: "fulfilled", value: "Task 3 success" },
//   { status: "rejected", reason: "Task 4 failed" },
//   { status: "fulfilled", value: "Task 5 success" }
// ]
 
const tasks = [
  async () => {
    await delay(1000);
    return "Task 1 success";
  },
  async () => {
    await delay(500);
    throw new Error("Task 2 failed");
  },
  async () => {
    await delay(800);
    return "Task 3 success";
  },
  async () => {
    await delay(300);
    throw new Error("Task 4 failed");
  },
  async () => {
    await delay(400);
    return "Task 5 success";
  }
];
 
function delay(ms){
  return new Promise(resolve => setTimeout(resolve, ms));
}
 
const result = await processTasks(tasks, 2);
console.log(result);

async function processTasks(tasks, concurrency){
  const result = new Array(tasks.length);
  let nextIndex = 0;

  async function test(){
    while(true){
      const index = nextIndex++;
      
      if(index >= tasks.length){
        return;
      }
    
      try{
      const value = await tasks[index]();
      result[index] = {
        status: "fulfilled",
        value
      }
      }catch(error){
        result[index] = {
          status: "rejected",
          reason: error.message
        };
      }
    }
  }

  const testing = Array.from({
    length: Math.min(concurrency, tasks.length)
  }, () => test());

  await Promise.all(testing);
  return result
}