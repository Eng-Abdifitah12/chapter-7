
//                       ----------------OBJECT-------------------


// 1
const student = { name: "Amina", age: 20, course: "Data Science" };
console.log(student);

// 2
const car = { brand: "Toyota", model: "Corolla", year: 2020 };
console.log(car);

// 3
const phone = { company: "Samsung", storage: "128GB", battery: "85%" };
console.log(phone);

// 4
function Employee(name, salary, role) {
  this.name = name;
  this.salary = salary;
  this.role = role;
}
const emp = new Employee("Khalid", 500, "Manager");
console.log(emp);

// 5
function Product(productName, price, inStock) {
  this.productName = productName;
  this.price = price;
  this.inStock = inStock;
}
const prod = new Product("Laptop", 1200, true);
console.log(prod);

// 6
function Book(title, author, pages) {
  this.title = title;
  this.author = author;
  this.pages = pages;
}
const book = new Book("JavaScript Basics", "John Doe", 250);
console.log(book);


// 7
class Teacher {
  constructor(name="Fatima", subject="Math", experience=5) {
    this.name = name;
    this.subject = subject;
    this.experience = experience;
  }
}
const teacher = new Teacher();
console.log(teacher);

// 8
class BankAccount {
  constructor(accountNumber, ownerName, balance) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = balance;
  }
}
const account = new BankAccount("AC12345", "Abdirahman", 3000);
console.log(account);

// 9
class Animal {
  constructor(type, color, age) {
    this.type = type;
    this.color = color;
    this.age = age;
  }
}
const animal = new Animal("Cat", "White", 2);
console.log(animal);


// 10
const laptop = { brand: "Dell", ram: "8GB", price: 700 };
console.log(laptop.brand);
laptop.ram = "16GB";
console.log(laptop);

// 11
const userProfile = { username: "Ali2025", email: "ali@example.com", age: 22 };
console.log(userProfile.email);
userProfile.email = "ali.new@example.com";
console.log(userProfile.email);

// 12
const hotelRoom = { roomNumber: 105, price: 50, type: "Single" };
console.log(hotelRoom.price);
hotelRoom.price = 40;
console.log(hotelRoom.price);


// 13
const car1 = { brand: "Honda", model: "Civic", year: 2019 };
car1.owner = "Omar";
car1["last-service-date"] = "2025-01-01";
console.log(car1);

// 14
const student1 = { name: "Maryam", grade: "A", school: "Afbaro Academy" };
student1.age = 18;
student1["favorite-subject"] = "Physics";
console.log(student1);

// 15
const shopItem = { itemName: "Milk", price: 2, category: "Food" };
shopItem.quantity = 30;
shopItem["discount-percentage"] = 10;
console.log(shopItem);


// 16
const menu = { burger: 5, pizza: 8, juice: 3 };
for (let item in menu) console.log(item + ":", menu[item]);

// 17
const cityInfo = { population: 500000, mayor: "Hassan", area: "200 sq km" };
for (let key in cityInfo) console.log(key + ":", cityInfo[key]);

// 18
const schedule = { math: "8:00 AM", english: "10:00 AM", science: "1:00 PM" };
for (let subject in schedule) console.log(subject + ":", schedule[subject]);


// 19
const movie = { title: "Inception", duration: "2h 30m", rating: 9 };
console.log(JSON.stringify(movie));

// 20
const jsonStr = '{"name":"Sara","age":25,"country":"Kenya"}';
const obj = JSON.parse(jsonStr);
console.log(obj.name, obj.age, obj.country);

// 21
const weather = { temperature: 32, humidity: "70%", condition: "Sunny" };
const weatherObj = JSON.parse(JSON.stringify(weather));
console.log(weatherObj);


