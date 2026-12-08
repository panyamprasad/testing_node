// Basic NodeJs:
    // What is NodeJs?
        // Node Js is runtime environment, and it's build in v8 engine.
        // Nodejs is use the javascript for backend development for application development.
        // And it's single thread and even driven. In event loop it will handle multiple phases like(setTimeout, I/p, pull, callstack, microtasks...etc);
        // Node js used the NPM package it's contains the millions of in build packages.
        // Over all Node Js is fast and scalable.
        //------------------------------------------------------------------------------
    // Why we use NodeJs?
        // We use the NodeJs because it's fast and scalable.
        // It's use the javascript for backend development.
        // It's single threaded and event driven.
        // It's have the NPM packages.
        // It's easy to learn.
        // It's have the large community support.
        // It's cross platform.
        // It's open source.
        // It's used for real time application.
        // It's used for microservices architecture.
        // It's used for serverless architecture.
        // It's used for API development.
        // ------------------------------------------------------------------------------
    // How to install NodeJs?
        // We can install the NodeJs from the official website(https://nodejs.org/en/download/).
        // After installing we can check the version of node and npm using the below command.
        // node -v
        // npm -v
        // How to run the NodeJs file?
        // We can run the NodeJs file using the below command.
        // node filename.js
        // ------------------------------------------------------------------------------
    // Create a simple server using NodeJs.
        const http = require('http');
        const server = http.createServer((req, res) =>{
            res.end("Hello NodeJs World");
        })
        server.listen(3000, () => {
            console.log("Server is running http://localhost:3000");
        });
    //------------------------------------------------------------------------------
    // Explain phases of the Node.js event loop.
    //   NodeJs is single-threaded for executing JavaScript, and it will use the event loop to execute the asynchronous
    //   operations without blocking the main thread.
    
    //   Event loop is heart of NodeJs, and it will handle the asynchronous operations such as
    //      - File Operations
    //      - API Calls
    //      - Database Calls
    //      - And Timers
    //   When NodeJs find the asynchronous operations it will assign the work to runtime/Libuv and continue the remain JS code.
    //
    //   When the asynchronous operations is complete, the callback becomes ready. The event loop process the ready callbacks 
    //   and put into callStack and process it.

    //   In Event loop there are multiple phases are there.
    //      1. Timers: In this phase the callback functions of setTimeout, setInterval are executed. Basically this functions 
    //                 are executed after the specified time.
    //      2. Pending callbacks: In this phase it will execute the pending or delayed input callbacks from previous operations.
    //      3. Poll: In this phase it will handle the completed input operations like  Database Queries, External Api calls
    //               File read & write once the execution is done it will process next.
    //      4. Check: In this phase it will execute the setImmediate functions.
    //      5. Close: In this phase the close event callback functions are executed.

    //   MicroTasks: In this phase promises, async/await callback functions are executed.
    //   Next Tick: In this phase the process.nextTick will executed.
    //   Note: The event loop is continues this process. Until the applications is running.
        
            // Basically the event loop execution flow will work like below:
               // 1. Synchronous code execution -- This is not in Event loop it will execute in CallStack
               // 2. microtasks execution.
               // 3. macro tasks execution. 
        
               const fs = require('fs');
                
               console.log("Start");  
                
               process.nextTick(() => {
                 console.log("nextTick 1");  
               });
                
               Promise.resolve().then(() => {
                 console.log("promise 1"); 
               });
                
               (async () => {
                 console.log("inside async start"); 
                 await Promise.resolve();
                 console.log("async after await");
               })();
                
               setTimeout(() => {
                 console.log("setTimeout 1"); 
               }, 0);
                
               setImmediate(() => {
                 console.log("setImmediate 1");
               });
                
               fs.readFile(__filename, () => {
                 console.log("fs.readFile callback");
                 setTimeout(() => console.log("setTimeout (inside readFile)"), 0);
                 setImmediate(() => console.log("setImmediate (inside readFile)"));
               });
               console.log("End");

            // For Example if we have the more infinity loops it will block the code. Even the asynchronous operations are complete also it will not process because callStack busy with loop. Like below.
                const fs = require('fs');

                fs.readFile("file.txt", () => {
                    console.log("File callback");
                });

                for (let i = 0; i < 1000000000000000; i++) {
                    // long synchronous work
                }

                console.log("Sync completed");

            // File operation
            //     ↓
            // Completed ✅
            //     ↓
            // Callback is READY
            //     ↓
            //     WAIT ❌
                
            // Why?
                
            // Call Stack is still busy
            // with the for loop

            // To overcome this problam will use the worker threads for heavy calculations.

                          Node.js
                            |
                    ┌────────┴────────┐
                    ↓                 ↓
            JavaScript          Async I/O
            execution           operations
                    |                 |
            Call Stack        libuv/runtime
                    |                 |
            BUSY with loop     File can finish
                    |                 |
                    └────────┬────────┘
                            ↓
                    Callback READY
                            ↓
                        WAITING
                            ↓
                    Call Stack FREE
                            ↓
                    Callback executes
        // ------------------------------------------------------------------------------
    // Difference between process.nextTick() and setImmediate()?
        // Process.nextTick() is used to execute the callback function immediately after the current operation is completed.
        // setImmediate() phase will execute in the event loop check phase.
        // Compare to the booth process.nextTick is higher priority.
        // So process.nextTick will always runs first if both are present in the same phase.
        // Example:
        console.log('Start');
        setImmediate(() =>{
            console.log('setImmediate');
        });
        process.nextTick(() => {
            console.log("Process.Nexttick")
        });
        console.log('End');
        //------------------------------------------------------------------------------

//---> What is the Debouncing and Throttling in NodeJs?
//      - Both Debouncing and Throttling are techniques used to control how frequently the function executes.
//      - Basically used this to improve the application performance, and avoid unnecessary function calls.

//      Debouncing:
//          - Debouncing means executing a function only after specific time period.
//          - For example, when a user performing operation continually, we will wait until the user stop the operation.
//          - Like Searching, Auto-save, Form Validation etc.

//      Throttling:
//          - Throttling is technique, to execute the function only once, within a specific time period. Even the user
//            trigger it multiple times.
//          - For Example Scrolling:
//              - Image User scroll the page continuously.
//              - Without Throttling the function will execute multiple time.
//              - With Throttling we allow the function to execute only specific time.

