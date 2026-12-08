const data = {
    name: 'Prasad'
}

function testing(city){
    console.log(`My Name is ${this.name}, I came from ${city}`);
}

testing.apply(data, 'Bangalore');
testing.bind(data, ['Bangalore']);
const test3 = testing.bind(data, 'Bangalore');

test3();