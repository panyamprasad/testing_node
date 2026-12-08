//---> Explain the Project Overview and Any one of the service from the scratch.
//
//---> What is the thread pull why use this? what is library for this.
//      1. NodeJs execute the JavaScript code on a main thread by default.
//      2. But some operations can be more time taken or background execution.
//      3. So the Libuv thread pull handle those operations without blocking the main thread.
//      4. Like background image processing, password hashing like this operations.
//      5. For CPU-Intensive tasks like heavy calculation, pdf generation these all tasks will use worker thread.
//
//---> sns & sqs how it will work?
//
//---> How you will fix the issue when duplicate notification deliver through the SNS?
//      1. To handle the duplicate notifications from SNS, we can make idempotency, and fix the duplicate notification.
//      2. Every notification we have the unique NotificationId and store it in database.
//      3. Before processing the notification will verify the DB.
//      4. If id will be there will skip the process otherwise will send the notification.
//      5. IF the duplicate notifications are process at same time, we check the the conditional write with attribute_not_exists.
//      6. In this scenario DB allow only one ID.
//
//---> What is the Stream? What types of Streams are there? Did you used any stream previously?
//
//---> How you will fix the timeout issue? Anytime did you face this issue? how you fixed.
//      1. Basically timeout issues will come, any lambda functions taking longer time, compare to configured timeout.
//      2. Because it was doing database calls or external api calls. Sometimes external api was slow, so will get the timeout issue.
//      3. So first we have to verify the cloudwatch logs, and understand the issue from where the issue is coming,
//      4. After Identify the slow part, will optimize the code and will remove unnecessary api calls,
//         and will check database connections.
//      5. If lambda itself if we required more time, will increase the timeout, but we can't increase timeout without
//         finding any issue.
//      6. If any operations taking more time, we changed the design to asynchronous processing using sqs.
//      7. After all these changes will monitor cloudwatch logs and verify the issue.
//
// Asked example coding questions:
const str = 'My Name is Panyam VaraPrasad, And my village Name is Porumamilla'

let value = str.split(" ");
let result = {};

for(let val of value){
    result[val] = result[val] ? result[val] +1 : 1;
}

console.log(result);


// Write a program that returns true if given value is within a range defined by start and end. Otherwise return false.
const range = { start: 10, end:30}

function findRange(val, range){
    return val >= range.start && val <= range.end;
}
console.log(findRange(50, range));
console.log(findRange(10, range));

// Asked about FrontEnd Questions:
// I said to Worked in Angular.
// How to render the component in angular.
//      1. In Angular, we normally render a component using its selector.
//      2. For example, if a component has the selector `app-user`, I can use `<app-user></app-user>` 
//         inside another component's HTML template. Angular identifies the selector and renders that component.
//      3. We can also render components conditionally using `*ngIf`, or dynamically using `ViewContainerRef.createComponent()` 
//         when the component needs to be created at runtime.
//      4. So the most common way is:
//              1. Component selector → use selector in HTML → Angular renders the component.

// What is the TypeScript Usecase?
//      1. FrontEnd & BackEnd development.
//      2. Find the errors at compile time means development time.
//      3. And It will provide best suggestions in editor tools.
//      4. Build the scalable backend microservices.
//      5. Form Validation, api Integration. etc...

// What is the customGuard? why use this?
//      1. A Custom Guard is used to decide whether a user can access a particular Angular route based on authentication or authorization.
//      2. For example, if I have an admin page, I don't want every user to access it. 
//         I can create a custom guard that checks whether the user is authenticated and has the required role or permission.
//      3. When the user tries to access the route, Angular executes the guard. If the guard returns true, the user can access the page. 
//         If it returns false, Angular prevents the navigation or redirects the user to another page.