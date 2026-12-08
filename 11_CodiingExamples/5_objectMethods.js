// What is output
let obj={
    name: 'ab',
    surname: 'c',
    fullname: this.name + this.surname
};

console.log(obj.fullname);

//Output : NAN - because this keyword refer only object method. But here we refers directly object property.
// Solution:
let obj={
    name: 'ab',
    lname: 'c',
    fullname(){
        return `${this.name}${this.lname}`
    }
};
console.log(obj.fullname());