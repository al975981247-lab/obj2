const usersDatabase = {};

for (let id = 1; id <= 10; id++) {
    let name = prompt(`${id}-foydalanuvchining ismini kiriting:`);
    let age = +prompt(`${id}-foydalanuvchining yoshini kiriting:`);
    usersDatabase[id] = {
        name: name,
        age: age
    };
    console.log(`Foydalanuvchi ${id}`);
    console.log(`Ismi ${usersDatabase[id].name}`);
    console.log(`Yoshi ${usersDatabase[id].age}`);
} 
console.log("Butun obyekt bazasi:", usersDatabase);
