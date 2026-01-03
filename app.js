const users = [];


function getRandomAge() {
    return Math.floor(Math.random() * 51) + 10; 
}

function getRandomName() {
    const firstNames = ["Ali", "Sara", "John", "Mary", "Ahmed", "Zara", "David", "Sophia", "Hassan", "Emma"];
    const lastNames = ["Khan", "Smith", "Ali", "Williams", "Patel", "Brown", "Lee", "Garcia", "Hussain", "Taylor"];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return firstName + " " + lastName;
}

function getRandomCountry() {
    const countries = ["Pakistan", "USA", "UK", "Germany", "Canada", "India", "Australia"];
    return countries[Math.floor(Math.random() * countries.length)];
}


for (let i = 0; i < 100; i++) {
    users.push({
        age: getRandomAge(),
        fullName: getRandomName(),
        country: getRandomCountry()
    });
}


const adults = users.filter(user => user.age >= 18);

console.log("All Users:", users);
console.log("Adult Users:", adults);
