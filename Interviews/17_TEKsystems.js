//---> Explain about the var, let, const?
//---> What is the List, set, map?
//      - List:
//              1. List is collection of multiple values.
//              2. It will allows the duplicates.
//              3. Maintain Insertion order.
//              4. Access elements using Index.
//              5. We can add different data type values.

//      - Set:
//              1. Set is collection of unique values.
//              2. Default it will remove the duplicates.
//              3. Maintain Insertion order.
//              4. Use the add(), delete(), has() methods to insert, check and delete purpose.

//      - Map:
//              1. Map is collection of key-value pairs.
//              2. Key can be any datatype.
//              3. Key must be unique.
//              4. Maintain Insertion order.
//              5. Use set(), get(), has() methods.

//---> What is closer?
//---> What is promises? async/await?
//---> What is middleware?
//---> What Event loop?
//---> How can will handle concurrency in NodeJs?
//---> What are the streams? Why use streams?
//---> What is vertical & horizontal scaling?
//      - Scaling means increasing the application capacity to handle the more users and request.
//      - There are two types of scaling are there:
//          1. Vertical Scaling: 
//                  - Vertical means we can increasing the capacity of existing server.
//                  - We can add more CPU form 2CPU TO 8 CPU.
//          2. Horizontal Scaling:
//                  - Horizontal means we can create the multiple servers and distribute the traffic using load balancer.
//                  - For example running the same NodeJs application in 3 different servers.
//      - In Real time application mostly will use the Horizontal scaling.

//---> What are built-in middleware you are using?
//      - In nodejs, especially when using ExpressJS built-in middleware are provide the middleware functionality.
//      - There three types of middlewares are there:
//          1. express.json():
//                  - Use this we can parse the incoming request.
//                  - Convert the JSON data to javaScript object.
//                  - We can access the data using req.body.

//          2. express.urlencoded:
//                  - Used this we can parse the data coming from HTML.

//          3. express.static():
//                  - Used to serve static files like images, CSS, JavaScript and HTML.
//                  - We don't need to write separate API routes to serve these files.

//---> What is difference between any, unknown and never in typescript?
//      - In Typescript never represent a function, and it will never complete normally.
//      - And it will never return a value.
//      - Mostly use this when function throw exception, infinity loops and exhaustive condition check.

//---> What is difference between Void and Never?
//      1. void:
//              - The function executes normally.
//              - It completes its execution.
//              - It doesn't return a meaningful value.

//      2. Never:
//              - The function never completes normally.
//              - It either throws an exception or runs an infinite loop.
//              - It never returns control normally to the caller.

//---> What is difference between Interface and Type?
//---> What are the Generics in TypeScript?
//---> What is decorator?
//      - Decorator is a special Function.
//      - It will add the extra functionality to a functions, methods, classes, parameters without modify existing logic.
//      - Using this for logging, authentication, authorization, validation, Caching purpose will use.
//      - There are different types of decorators are there, use this we can define controllers, http methods.
//      - @Get, @Post, @Controller, @Injectable like this decorators are there.
//
//---> How you implemented authentication?
//
//---> HTTP Status Codes? Why use those?
//      - 200 : Success
//      - 201 : Created
//      - 400 : Bad Request
//      - 401 : Unauthorized
//      - 403 : Forbidden
//      - 400 : Not Found
//      - 500 : Internal Server Error
//
//---> What are the HTTP methods? What is different between POST/PUT/PATCH..?
//---> Asked one coding Question:
const input = [2,3,7,13,12]
const target = 9

function twoSum(input, target){
    const map = new Map();
    for(let i=0; i<input.length; i++){
        const value = target - input[i];

        if(map.has(value)){
            return [map.get(value), i];
        }
        map.set(input[i], i);
    }
    return[];
}
console.log(twoSum(input, target));