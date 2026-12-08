//---> Introduction & Project details?
//---> Day to day activities?
//      1. Daily I will attend the DSM-daily standUp meeting in the morning, and will update my previous day updates,
//         as well current day work updates or any blockers.
//      2. And go thought the JIRA stories, and discuss with product owner or team members if any clarity required.
//      3. And developing the current tasks, fixing the bugs, doing the code reviews for other team members changes before
//         pulling the latest code.
//      4. And I will support if any team members faces any issues.
//
//---> Implemented Project I told to PAF service?
//---> Asked about authentication? How you implemented it?
//---> If any issues happens in API? How you resolve it? How you will get those information?
//      1. When our APIs running in production, we can use cloudwatch for monitoring and logging.
//      2. We configure the cloudWatch alarms to monitor the errors, lambda failures, execution duration and throttling.
//      3. When the issues happen cloudWatch send the notifications to our team, through the SNS or other notification configuration.
//      4. First will check the cloudWatch logs and identify the issue, whether it's happen any code issue, db Issue, or any
//         external services issues.
//      5. If the issue is related to code, will fix it, run the unit testcases, then will plan to deploy.
//      6. If it's critical production issue, it's impact on multiple other api's, better to will rollback the code
//         previous stable version.
//      7. After the will analyze the issue, monitor it again, and fix it proper solution, then will process to PROD.
//
//---> How will you know UI Users are facing issues?
//      - There are different ways we can Identify the issues.
//          1. Backend Monitoring: Backend infra or other team, they are monitoring the logs and metrics.
//          2. Frontend Monitoring: API failures, JavaScriptErrors, Browser side issues.
//          3. Customer Support feedback: Sometimes the API will work technically, but the business flow will not complete,
//              this suchication, support team raise a ticket, and appropriate team can take it and handle it.

//---> Asked about the experience about AI tools?
//      1. I have experience in AI tools like Copilot and Cursor.
//      2. Basically we use this tools to improve development productivity, when we are working with legacy NodeJs codebases.
//      3. And use this mainly :
//          - Understand the existing functionality, 
//          - Refactoring the code, 
//          - Identify the issues,
//          - Writing the unit testcases,
//          - And improving the code quality.
//      4. My approach is to use the AI tools for a development assistant purpose.
//      5. Always we do the code reviews, and validate the existing functionality, do the regression testing everything.
//      6. And never should not provide the sensitive information like:
//          - User credentials, 
//          - Account information, 
//          - DB related inforamtion. etc...
//      7. So AI help us write code faster, but security, code quality these all are we have to takeover.

//---> How you assign the permission to user? 
const res = require("express/lib/response");

//---> Coding Example: Gave two arrays and asking output without in build methods.
const arr1 = [
  { a: 4, b: 6, f: 7 }
];

const arr2 = [
  { a: 9, m: 6, f: 7, y: 8 }
];

// Output:
// {
//   a: [4, 9],
//   b: 6,
//   f: [7, 7],
//   m: 6,
//   y: 8
// }

function mergeObjects(arr1, arr2){
    const result = {};

    function process(arr){
        for(let i=0; i<arr.length; i++){
            const obj = arr[i];

            for(let key in obj){
                if(key in result){
                    if(typeof result[key] === 'object'){
                        result[[key][result[key].length]] = obj[key];
                    }else{
                        result[key] = [result[key], obj[key]];
                    }
                }else{
                    result[key] = obj[key];
                }
            }
        }
    }
    process(arr1);
    process(arr2);

    return result;
}

console.log(mergeObjects(arr1, arr2));