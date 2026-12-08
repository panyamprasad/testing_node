function Person(name){ // Person is Constructor Method
    this.name = name;
}

Person.prototype.sayHello = function(){ // It's add's a shared method to it's protoType.
    console.log('Hello '+this.name);
}

const user1 = new Person("Prasad"); // These two are can access the sayHello() method.
const user2 = new Person("Panyam");

// So We don't need to create the separate copy of the method for each object.
user1.sayHello();
user2.sayHello();