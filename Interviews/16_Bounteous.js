//---> What are the modules are there in your nestJs applications?
//---> What is the API functional flow, what are layers are there?
//---> What is difference between var let and const?
//---> What is Custom Decorator?
//      - Custom Decorator is used to reuse the common functionality, and reduce the duplication.
//      - Mostly use this in NestJs for logging, role-based access, retrieving logged-in information and validation.
//---> Asked Coding question like below:
const input = [2,3,7,13,12]
const target = 9
const output = [0,2]
//------
function twoSum(input, target){
    const map = new Map();

    for(let i=0; i<input.length; i++){
        const value = target- input[i];

        if(map.has(value)){
            return [map.get(value), i];
        }

        map.set(input[i], i);
    }

    result;
}
console.log(twoSum(input, target));

//--------------------------------------------------------------------------
//---> What is difference between microtask and macrotask?
//---> Asked real time scenario how should you process the records from xlcs file to db? What is your approach?
//---> Asked real time scenario like below: if Admin remove the manager permission what is process? what is ur approach?

Admin
  - user.create
  - user.update
  - user.delete
  - reports.view
 
Manager
  - user.view
  - user.update
  - reports.view
 
Employee
  - user.view

// roles table
// user table
// permission table
// role-permission one to many
// user-role one to many

@RoleGuard()
@Put(':id')
updateUser() {}
 
