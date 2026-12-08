// ---> 1. What are the Lambda Layers?
// 		1. Lambda layers are nothing but it is common code, or common libraries, we can share this entire project where we need it.
// 		2. For example if we have the common utilities and dependencies in multiple lambda functions, we can kept this in single file or folder we can use this across all the files, this is called layers. 
// 		3. Main use of layers are reduce the duplicate code.
// 		4. Improve the performance.
// 		5. Reduce the deployment package size.

// ---> 2. How you are debugging the logs?
// 		Debugging the logs in multiple ways depending on the stage.
// 			1. In local development will use the console.log and find the errors.
// 			2. For aws lambda, I check the logs in cloudWatch.
// 			3. This way I can find and fix  the issues quickly.
	
// ---> 3. How node will work? if it is single threaded?
// 		1. Yes NodeJs is single thread, it doesn't means it will execute one task at a time, it means it will use single main thread.
//		2. Event though it will handle the asynchronous multiple input operations without blocking the main thread using Eventloop &
//		   Libuv thread pool.
//		3. When the asynchronous input operation is complete, it's callback is ready, and event loop process this to callstack when
// 		   callstack will be free.
//		4. If any CPU intensive tasks like file processing, document generation or heavy calculations instead of block the main loop
//			we can use the worker thread and process this.
//		5. Like this Node will execute asynchronous operations even it is single thread. 
	
// ---> 4. Challenging task?
// ---> 5. Brief Introduction?
// ---> 6. Remove the duplicates from array, and sort the result based on the duplicate value count?
			function sorting(arr){
				const unique = {}; // Here we created a empty object.
				arr.forEach(value => { // And then are using the foreach loop and find the each number how many times appears.
					unique[value] = (unique[value] || 0) + 1;
				});
				return [...new Set(arr)].sort((a,b) => unique[b]-unique[a]); // And using the new Set removing the duplicate from array. And using the sort we can compare the counts and put the highest to lowest.
			}

			console.log(sorting([1,1,1,2,2,2,2,3,3,3,3,3,2,2,3,3,4,4,4,4,3,2,1]))