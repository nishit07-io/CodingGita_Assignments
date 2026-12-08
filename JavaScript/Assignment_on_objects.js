// //Objects in JavaScript

// // Section 1: What Is an Object?


// // Q1. Create an object named book with three properties.

// var book = {
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     pages: 208
// };

// console.log(book);

// // Output:
// // { title: "The Alchemist", author: "Paulo Coelho", pages: 208 }


// // Q2. Create an object containing a string, number and boolean.

// var details = {
//     name: "Ayush",
//     age: 20,
//     isStudent: true
// };

// console.log(details);

// // Output:
// // { name: "Ayush", age: 20, isStudent: true }


// // Q3. Create a person object with different types of values.

// var person = {
//     name: "Rahul",
//     age: 22,
//     isStudent: true,
//     hobbies: ["Reading", "Gaming", "Coding"],
//     address: {
//         city: "Delhi",
//         pincode: 110001
//     }
// };

// console.log(person);

// // Output:
// // Person object containing string, number, boolean, array
// // and nested object.


// // Q4. Create an object with all six types of values.

// var employee = {
//     name: "Amit",
//     salary: 35000,
//     isWorking: true,
//     skills: ["HTML", "CSS", "JavaScript"],
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     },
//     showMessage: function () {
//         return "Employee details are available.";
//     }
// };

// console.log(employee.showMessage());

// // Output:
// // Employee details are available.


// // Q5. Student object with a greeting method.

// var student = {
//     name: "Ayush",
//     greet: function () {
//         return "Hello, my name is " + this.name;
//     }
// };

// console.log(student.greet());

// // Output:
// // Hello, my name is Ayush



// // Section 2: Why Do We Need Objects?

// // Q1. Convert separate variables into one object.

// var studentName = "Rahul";
// var studentAge = 20;
// var studentCity = "Delhi";

// var studentDetails = {
//     name: studentName,
//     age: studentAge,
//     city: studentCity
// };

// console.log(studentDetails);

// // Output:
// // { name: "Rahul", age: 20, city: "Delhi" }


// // Q2. Create a product object.

// var product = {
//     name: "Laptop",
//     price: 45000,
//     available: true
// };

// console.log(product);

// // Output:
// // { name: "Laptop", price: 45000, available: true }


// // Q3. Why are objects better than separate variables?
// // Answer: Objects group related information in one place. They make data easier to organize, access and manage.


// // Q4. Create student and book objects.

// var studentInfo = {
//     name: "Mahir",
//     age: 21,
//     marks: 85
// };

// var bookInfo = {
//     title: "JavaScript Basics",
//     author: "John",
//     pages: 250
// };

// console.log(studentInfo);
// console.log(bookInfo);

// // Output:
// // Student details grouped inside one object.
// // Book details grouped inside another object.


// // Q5. Convert five car variables into one object.

// var car = {
//     brand: "Toyota",
//     model: "Fortuner",
//     color: "Black",
//     year: 2024,
//     price: 3500000
// };

// console.log(car);

// // Output:
// // { brand: "Toyota", model: "Fortuner", color: "Black",
// //   year: 2024, price: 3500000 }



// // Section 3: Creating Objects


// // Q1. Create a student object using object literal syntax.

// var studentObject = {
//     name: "Jenil",
//     age: 20,
//     marks: 90
// };

// console.log(studentObject);

// // Output:
// // { name: "Jenil", age: 20, marks: 90 }


// // Q2. Create an empty object using new Object().

// var teacher = new Object();

// teacher.name = "Amit";
// teacher.subject = "JavaScript";
// teacher.experience = 5;

// console.log(teacher);

// // Output:
// // { name: "Amit", subject: "JavaScript", experience: 5 }


// // Q3. Create a Car constructor function and two objects.

// function Car(brand, model) {
//     this.brand = brand;
//     this.model = model;
// }

// var carOne = new Car("Toyota", "Fortuner");
// var carTwo = new Car("Mahindra", "Thar");

// console.log(carOne);
// console.log(carTwo);

// // Output:
// // Car { brand: "Toyota", model: "Fortuner" }
// // Car { brand: "Mahindra", model: "Thar" }


// // Q4. Create employee data using object literal and constructor.

// var employeeOne = {
//     name: "Rahul",
//     salary: 30000
// };

// function Employee(name, salary) {
//     this.name = name;
//     this.salary = salary;
// }

// var employeeTwo = new Employee("Rahul", 30000);

// console.log(employeeOne);
// console.log(employeeTwo);

// // Output:
// // Both objects contain name: Rahul and salary: 30000.


// // Q5. Create three student objects using a constructor function.

// function Student(name, marks) {
//     this.name = name;
//     this.marks = marks;
// }

// var students = [
//     new Student("Jenil", 85),
//     new Student("Mahir", 90),
//     new Student("Arjun", 78)
// ];

// console.log(students);

// // Output:
// // Three student objects stored inside an array.


// // Section 4: Accessing Object Properties


// // Q1. Access name and age using dot notation.

// var studentDetailsObject = {
//     name: "Ayush",
//     age: 20
// };

// console.log(studentDetailsObject.name);
// console.log(studentDetailsObject.age);

// // Output:
// // Ayush
// // 20


// // Q2. Access a property with a space using bracket notation.

// var personDetails = {
//     "full name": "Rahul Kumar",
//     age: 22
// };

// console.log(personDetails["full name"]);

// // Output:
// // Rahul Kumar


// // Q3. Access a property using a variable.

// var user = {
//     name: "Mahir",
//     age: 21
// };

// var propertyName = "name";

// console.log(user[propertyName]);

// // Output:
// // Mahir


// // Q4. Create five properties and access using dot and bracket notation.

// var mobile = {
//     brand: "Samsung",
//     model: "S24",
//     color: "Black",
//     price: 75000,
//     available: true
// };

// // Access using dot notation.
// console.log(mobile.brand);
// console.log(mobile.model);
// console.log(mobile.color);
// console.log(mobile.price);
// console.log(mobile.available);

// // Access using bracket notation.
// console.log(mobile["brand"]);
// console.log(mobile["model"]);
// console.log(mobile["color"]);
// console.log(mobile["price"]);
// console.log(mobile["available"]);

// // Output:
// // Both methods print the same property values.


// // Q5. Correct and incorrect ways of accessing a property.

// var carDetails = {
//     brand: "BMW",
//     model: "X5"
// };

// var keyName = "brand";

// // Incorrect way: This looks for a property literally named keyName.
// // console.log(carDetails.keyName);

// // Correct way: This uses the value stored inside keyName.
// console.log(carDetails[keyName]);

// // Output:
// // BMW



// // Section 5: Adding New Properties


// // Q1. Add a third property to an existing object.

// var laptop = {
//     brand: "Dell",
//     price: 50000
// };

// laptop.color = "Silver";

// console.log(laptop);

// // Output:
// // { brand: "Dell", price: 50000, color: "Silver" }


// // Q2. Add a property with a space in its key.

// var userDetails = {
//     name: "Ayush",
//     age: 20
// };

// userDetails["full address"] = "Ahmedabad, Gujarat";

// console.log(userDetails);

// // Output:
// // Object now contains the full address property.


// // Q3. Add four properties to an empty object.

// var school = {};

// school.name = "ABC School";
// school.city = "Ahmedabad";
// school.students = 500;
// school.isOpen = true;

// console.log(school);

// // Output:
// // { name: "ABC School", city: "Ahmedabad",
// //   students: 500, isOpen: true }


// // Q4. Add normal and space-containing properties.

// var studentRecord = {
//     name: "Jenil",
//     marks: 88
// };

// studentRecord.age = 20;
// studentRecord["favorite subject"] = "Computer Science";

// console.log(studentRecord);

// // Output:
// // Object contains name, marks, age and favorite subject.


// // Q5. Add properties using both dot and bracket notation.

// var bookDetails = {};

// bookDetails.title = "JavaScript Guide";
// bookDetails.author = "John";
// bookDetails["total pages"] = 300;
// bookDetails["publication year"] = 2024;

// console.log(bookDetails);

// // Output:
// // Object contains all four properties.



// // Section 6: Updating Property Values


// // Q1. Update the age of a student.

// var studentAgeDetails = {
//     name: "Rahul",
//     age: 19
// };

// studentAgeDetails.age = 21;

// console.log(studentAgeDetails);

// // Output:
// // { name: "Rahul", age: 21 }


// // Q2. Update properties using dot and bracket notation.

// var employeeDetails = {
//     name: "Amit",
//     salary: 30000,
//     city: "Delhi"
// };

// employeeDetails.salary = 40000;
// employeeDetails["city"] = "Ahmedabad";

// console.log(employeeDetails);

// // Output:
// // { name: "Amit", salary: 40000, city: "Ahmedabad" }


// // Q3. Print the object before and after updating two properties.

// var bike = {
//     brand: "Honda",
//     model: "Shine",
//     price: 80000
// };

// console.log("Before update:", bike);

// bike.model = "SP 125";
// bike.price = 95000;

// console.log("After update:", bike);

// // Output:
// // Before update: { brand: "Honda", model: "Shine", price: 80000 }
// // After update: { brand: "Honda", model: "SP 125", price: 95000 }


// // Q4. Change a number property into a string.

// var productDetails = {
//     price: 500
// };

// console.log(typeof productDetails.price);

// productDetails.price = "Five Hundred";

// console.log(productDetails.price);
// console.log(typeof productDetails.price);

// // Output:
// // number
// // Five Hundred
// // string


// // Q5. Update properties using new values defined by the user.

// var userProfile = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };

// // These variables represent new values provided by the user.
// var newName = "Ayush";
// var newAge = 21;
// var newCity = "Ahmedabad";

// userProfile.name = newName;
// userProfile.age = newAge;
// userProfile.city = newCity;

// console.log(userProfile);

// // Output:
// // { name: "Ayush", age: 21, city: "Ahmedabad" }



// // Section 7: Deleting Properties


// // Q1. Delete one property from a student object.

// var studentProfile = {
//     name: "Mahir",
//     age: 21,
//     marks: 90
// };

// delete studentProfile.marks;

// console.log(studentProfile);

// // Output:
// // { name: "Mahir", age: 21 }


// // Q2. Delete a property that does not exist.

// var personProfile = {
//     name: "Rahul",
//     age: 22
// };

// var deleteResult = delete personProfile.salary;

// console.log(deleteResult);
// console.log(personProfile);

// // Output:
// // true
// // { name: "Rahul", age: 22 }

// // Explanation: Deleting a non-existing property does not cause an error. The delete operator returns true in this case.


// // Q3. Delete two properties from an object.

// var mobileDetails = {
//     brand: "Samsung",
//     model: "S24",
//     color: "Black",
//     price: 75000
// };

// delete mobileDetails.color;
// delete mobileDetails.price;

// console.log(mobileDetails);

// // Output:
// // { brand: "Samsung", model: "S24" }


// // Q4. Delete a property only if it exists.

// var account = {
//     username: "ayush123",
//     email: "ayush@example.com",
//     age: 20
// };

// if ("email" in account) {
//     delete account.email;
// }

// console.log(account);

// // Output:
// // { username: "ayush123", age: 20 }


// // Q5. Access a property after deleting it.

// var bookRecord = {
//     title: "JavaScript Basics",
//     author: "John"
// };

// delete bookRecord.author;

// console.log(bookRecord.author);

// // Output:
// // undefined

// // Explanation: After deleting the author property, accessing it returns undefined.


// // Section 8: Objects Can Store Anything


// // Q1. Object containing an array.

// var studentHobbies = {
//     name: "Ayush",
//     hobbies: ["Coding", "Gaming", "Reading"]
// };

// console.log(studentHobbies.hobbies);

// // Output:
// // ["Coding", "Gaming", "Reading"]


// // Q2. Object containing another object.

// var studentAddress = {
//     name: "Rahul",
//     address: {
//         city: "Delhi",
//         pincode: 110001
//     }
// };

// console.log(studentAddress);

// // Output:
// // Student object containing a nested address object.


// // Q3. Product with colors and manufacturer details.

// var productInfo = {
//     name: "Laptop",
//     price: 60000,
//     colors: ["Black", "Silver", "White"],
//     manufacturer: {
//         name: "Dell",
//         country: "USA"
//     }
// };

// console.log(productInfo);

// // Output:
// // Product object containing colors array and manufacturer object.


// // Q4. Add a method that uses other properties of the same object.

// var userInfo = {
//     name: "Ayush",
//     city: "Ahmedabad",

//     getInfo: function () {
//         return this.name + " lives in " + this.city;
//     }
// };

// console.log(userInfo.getInfo());

// // Output:
// // Ayush lives in Ahmedabad


// // Q5. Object with string, number, array, nested object and method.

// var college = {
//     name: "ABC College",
//     students: 1200,
//     courses: ["BCA", "BBA", "B.Tech"],
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     },

//     getCollegeInfo: function () {
//         return this.name + " has " + this.students + " students.";
//     }
// };

// console.log(college.getCollegeInfo());
// console.log(college.courses);
// console.log(college.address.city);

// // Output:
// // ABC College has 1200 students.
// // ["BCA", "BBA", "B.Tech"]
// // Ahmedabad



// // Section 9: Methods & the this Keyword


// // Q1. Object with a method that prints a message.

// var messageObject = {
//     showMessage: function () {
//         console.log("Welcome to JavaScript!");
//     }
// };

// messageObject.showMessage();

// // Output:
// // Welcome to JavaScript!


// // Q2. Use this to access the object's name.

// var personObject = {
//     name: "Ayush",

//     showName: function () {
//         console.log("My name is " + this.name);
//     }
// };

// personObject.showName();

// // Output:
// // My name is Ayush


// // Q3. Student object with getDetails method.

// var studentRecordDetails = {
//     name: "Jenil",
//     marks: 85,

//     getDetails: function () {
//         return "Name: " + this.name + ", Marks: " + this.marks;
//     }
// };

// console.log(studentRecordDetails.getDetails());

// // Output:
// // Name: Jenil, Marks: 85


// // Q4. Check whether a student has passed.

// var resultStudent = {
//     name: "Mahir",
//     marks: 75,

//     checkResult: function () {
//         if (this.marks >= 40) {
//             return "Passed";
//         } else {
//             return "Failed";
//         }
//     }
// };

// console.log(resultStudent.checkResult());

// // Output:
// // Passed


// // Q5. Object with full name and adult status methods.

// var personDetailsObject = {
//     firstName: "Ayush",
//     lastName: "Kumar",
//     age: 20,

//     getFullName: function () {
//         return this.firstName + " " + this.lastName;
//     },

//     checkAdult: function () {
//         if (this.age >= 18) {
//             return "Adult";
//         } else {
//             return "Minor";
//         }
//     }
// };

// console.log(personDetailsObject.getFullName());
// console.log(personDetailsObject.checkAdult());

// // Output:
// // Ayush Kumar
// // Adult



// // Section 10: Looping Through an Object


// // Q1. Print all keys using for...in.

// var studentData = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi",
//     marks: 85
// };

// for (var key in studentData) {
//     console.log(key);
// }

// // Output:
// // name
// // age
// // city
// // marks


// // Q2. Print all values using for...in.

// var employeeData = {
//     name: "Amit",
//     age: 25,
//     salary: 35000
// };

// for (var key in employeeData) {
//     console.log(employeeData[key]);
// }

// // Output:
// // Amit
// // 25
// // 35000


// // Q3. Print both key and value.

// var carData = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2024
// };

// for (var key in carData) {
//     console.log(key + ": " + carData[key]);
// }

// // Output:
// // brand: Toyota
// // model: Fortuner
// // year: 2024


// // Q4. Count the total number of properties.

// var bookData = {
//     title: "JavaScript",
//     author: "John",
//     pages: 300,
//     price: 500
// };

// var propertyCount = 0;

// for (var key in bookData) {
//     propertyCount++;
// }

// console.log("Total properties:", propertyCount);

// // Output:
// // Total properties: 4


// // Q5. Print only properties whose values are numbers.

// var mixedData = {
//     name: "Ayush",
//     age: 20,
//     city: "Ahmedabad",
//     marks: 90,
//     isStudent: true
// };

// for (var key in mixedData) {
//     if (typeof mixedData[key] === "number") {
//         console.log(key + ": " + mixedData[key]);
//     }
// }

// // Output:
// // age: 20
// // marks: 90



// // Section 11: Nested Objects


// // Q1. Student object with nested address.

// var studentAddressInfo = {
//     name: "Rahul",
//     address: {
//         city: "Delhi",
//         pincode: 110001
//     }
// };

// console.log(studentAddressInfo);

// // Output:
// // Student object containing nested address.


// // Q2. Access and print the city.

// console.log(studentAddressInfo.address.city);

// // Output:
// // Delhi


// // Q3. Company with nested address and employees array.

// var company = {
//     name: "Tech Solutions",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat",
//         pincode: 380001
//     },
//     employees: ["Rahul", "Amit", "Jenil"]
// };

// console.log(company);

// // Output:
// // Company object containing address and employees.


// // Q4. Print all properties of a nested object.

// var addressDetails = {
//     city: "Ahmedabad",
//     state: "Gujarat",
//     pincode: 380001
// };

// for (var key in addressDetails) {
//     console.log(key + ": " + addressDetails[key]);
// }

// // Output:
// // city: Ahmedabad
// // state: Gujarat
// // pincode: 380001


// // Q5. Create a deeply nested object.

// var schoolDetails = {
//     name: "ABC School",
//     location: {
//         country: "India",
//         state: {
//             name: "Gujarat",
//             city: {
//                 name: "Ahmedabad"
//             }
//         }
//     }
// };

// console.log(schoolDetails.location.state.city.name);

// // Output:
// // Ahmedabad



// // Section 12: Array of Objects


// // Q1. Create three student objects and print the first student's name.

// var studentList = [
//     { name: "Jenil", marks: 85 },
//     { name: "Mahir", marks: 90 },
//     { name: "Arjun", marks: 78 }
// ];

// console.log(studentList[0].name);

// // Output:
// // Jenil


// // Q2. Print name and marks of every student.

// for (var i = 0; i < studentList.length; i++) {
//     console.log("Name:", studentList[i].name);
//     console.log("Marks:", studentList[i].marks);
// }

// // Output:
// // Name: Jenil
// // Marks: 85
// // Name: Mahir
// // Marks: 90
// // Name: Arjun
// // Marks: 78


// // Q3. Create product objects and print their names.

// var productList = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 800 },
//     { name: "Keyboard", price: 1500 }
// ];

// for (var i = 0; i < productList.length; i++) {
//     console.log(productList[i].name);
// }

// // Output:
// // Laptop
// // Mouse
// // Keyboard


// // Q4. Find the student with the highest marks.

// var highestStudent = studentList[0];

// for (var i = 1; i < studentList.length; i++) {
//     if (studentList[i].marks > highestStudent.marks) {
//         highestStudent = studentList[i];
//     }
// }

// console.log("Highest marks student:", highestStudent.name);
// console.log("Marks:", highestStudent.marks);

// // Output:
// // Highest marks student: Mahir
// // Marks: 90


// // Q5. Calculate the average marks of five students.

// var fiveStudents = [
//     { name: "Jenil", marks: 85 },
//     { name: "Mahir", marks: 90 },
//     { name: "Arjun", marks: 78 },
//     { name: "Yashvi", marks: 88 },
//     { name: "Krishna", marks: 79 }
// ];

// var totalMarks = 0;

// for (var i = 0; i < fiveStudents.length; i++) {
//     totalMarks = totalMarks + fiveStudents[i].marks;
// }

// var averageMarks = totalMarks / fiveStudents.length;

// console.log("Total marks:", totalMarks);
// console.log("Average marks:", averageMarks);

// // Output:
// // Total marks: 420
// // Average marks: 84



// // Section 13: Objects vs Arrays

// // Q1. Example where an object is the correct choice.

// // An object is suitable for storing details of one student.

// var singleStudent = {
//     name: "Ayush",
//     age: 20,
//     marks: 90
// };

// console.log(singleStudent);


// // Q2. Example where an array is the correct choice.

// // An array is suitable for storing a list of student names.

// var studentNames = ["Ayush", "Rahul", "Mahir", "Jenil"];

// console.log(studentNames);


// // Q3. One book object and an array containing three books.

// var singleBook = {
//     title: "The Alchemist",
//     author: "Paulo Coelho"
// };

// var books = [
//     "The Alchemist",
//     "Atomic Habits",
//     "Rich Dad Poor Dad"
// ];

// console.log(singleBook);
// console.log(books);


// // Q4. Main difference between objects and arrays.
// // Answer:
// // An object stores related information using named keys.
// // An array stores an ordered list of values using numerical indexes.
// //
// // Example:
// // Object: { name: "Ayush", age: 20 }
// // Array: ["Ayush", "Rahul", "Mahir"]


// // Q5. List of employees vs details of one employee.
// // Answer:
// // Use an array when storing a list of employees.
// // Use an object when storing the details of one employee.

// var oneEmployee = {
//     name: "Rahul",
//     salary: 30000
// };

// var employeeList = [
//     { name: "Rahul", salary: 30000 },
//     { name: "Amit", salary: 35000 },
//     { name: "Jenil", salary: 40000 }
// ];

// console.log(oneEmployee);
// console.log(employeeList);


// // Section 14: Checking Properties & Getting Keys / Values


// // Q1. Check whether age exists using the in operator.

// var personData = {
//     name: "Ayush",
//     age: 20,
//     city: "Ahmedabad"
// };

// console.log("age" in personData);

// // Output:
// // true


// // Q2. Use Object.keys() to print all keys.

// var carInfo = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2024
// };

// console.log(Object.keys(carInfo));

// // Output:
// // ["brand", "model", "year"]


// // Q3. Use Object.values() and Object.entries().

// var studentInfoObject = {
//     name: "Mahir",
//     age: 21,
//     marks: 90
// };

// console.log(Object.values(studentInfoObject));
// console.log(Object.entries(studentInfoObject));

// // Output:
// // ["Mahir", 21, 90]
// // [["name", "Mahir"], ["age", 21], ["marks", 90]]


// // Q4. Print a property only if it exists.

// var userData = {
//     name: "Rahul",
//     age: 22
// };

// if ("email" in userData) {
//     console.log(userData.email);
// } else {
//     console.log("Not found");
// }

// // Output:
// // Not found


// // Q5. Count properties using Object.keys().

// var mobileInfo = {
//     brand: "Samsung",
//     model: "S24",
//     color: "Black",
//     price: 75000
// };

// var totalProperties = Object.keys(mobileInfo).length;

// console.log("Total properties:", totalProperties);

// // Output:
// // Total properties: 4



// // Section 15: Complete Example


// // Q1. Student object with scores array and total method.

// var studentMarks = {
//     name: "Ayush",
//     scores: [80, 90, 85],

//     getTotal: function () {
//         var total = 0;

//         for (var i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         return total;
//     }
// };

// console.log(studentMarks.getTotal());

// // Output:
// // 255


// // Q2. Create getAverage method for any number of scores.

// var averageStudent = {
//     name: "Rahul",
//     scores: [80, 90, 70, 85],

//     getAverage: function () {
//         var total = 0;

//         for (var i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         return total / this.scores.length;
//     }
// };

// console.log(averageStudent.getAverage());

// // Output:
// // 81.25


// // Q3. Return both total and average of marks.

// var resultStudentInfo = {
//     name: "Mahir",
//     scores: [80, 90, 85],

//     getResult: function () {
//         var total = 0;

//         for (var i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         var average = total / this.scores.length;

//         return {
//             total: total,
//             average: average
//         };
//     }
// };

// console.log(resultStudentInfo.getResult());

// // Output:
// // { total: 255, average: 85 }


// // Q4. Return the highest score using this.

// var highestScoreStudent = {
//     name: "Arjun",
//     scores: [75, 95, 88, 82],

//     getHighest: function () {
//         var highest = this.scores[0];

//         for (var i = 1; i < this.scores.length; i++) {
//             if (this.scores[i] > highest) {
//                 highest = this.scores[i];
//             }
//         }

//         return highest;
//     }
// };

// console.log(highestScoreStudent.getHighest());

// // Output:
// // 95


// // Q5. Student object with average and grade methods.

// var gradeStudent = {
//     name: "Jenil",
//     scores: [85, 90, 80],

//     getAverage: function () {
//         var total = 0;

//         for (var i = 0; i < this.scores.length; i++) {
//             total = total + this.scores[i];
//         }

//         return total / this.scores.length;
//     },

//     getGrade: function () {
//         var average = this.getAverage();

//         if (average >= 80) {
//             return "A";
//         } else if (average >= 60) {
//             return "B";
//         } else {
//             return "C";
//         }
//     }
// };

// console.log("Name:", gradeStudent.name);
// console.log("Average:", gradeStudent.getAverage());
// console.log("Grade:", gradeStudent.getGrade());

// // Output:
// // Name: Jenil
// // Average: 85
// // Grade: A


// // Section 16: Common Mistakes


// // Q1. Wrong and correct way to access a property using a variable.

// var personRecord = {
//     name: "Ayush",
//     age: 20
// };

// var property = "name";

// // Wrong way:
// // console.log(personRecord.property);
// // This searches for a property literally named "property".

// // Correct way:
// console.log(personRecord[property]);

// // Output:
// // Ayush


// // Q2. Access a property with a space in its key.

// var userRecord = {
//     "full name": "Ayush Kumar"
// };

// console.log(userRecord["full name"]);

// // Output:
// // Ayush Kumar

// // Explanation: Bracket notation is required for property names that contain spaces.


// // Q3. Why should we not depend on object property order?
// // Answer: Objects are mainly designed to store data using named keys. We should access values using their property names instead of depending on their position.

// // Example:

// var bookRecord = {
//     title: "JavaScript",
//     author: "John",
//     pages: 300
// };

// console.log(bookRecord.title);

// // Output:
// // JavaScript


// // Q4. Incorrect and correct use of this.

// // Incorrect example:
// // Here, this is used without an object method context. In a regular function call, this does not refer to the student object.

// // var studentWrong = {
// //     name: "Rahul",
// //     showName: function () {
// //         return this.studentName;
// //     }
// // };

// // Correct example:

// var studentCorrect = {
//     name: "Rahul",

//     showName: function () {
//         return this.name;
//     }
// };

// console.log(studentCorrect.showName());

// // Output:
// // Rahul


// // Q5. Identify and fix three common mistakes.

// // Incorrect code examples:

// // Mistake 1: Incorrect property access.
// // var wrongStudent = { name: "Ayush" };
// // console.log(wrongStudent[name]);
// // Error: name is treated as a variable instead of a string.

// // Mistake 2: Incorrect assignment.
// // var wrongBook = { title: "JavaScript" };
// // wrongBook.title == "Python";
// // Error: == compares values; it does not update a property.

// // Mistake 3: Incorrect method access.
// // var wrongPerson = {
// //     name: "Rahul",
// //     greet: function () {
// //         return "Hello " + this.fullName;
// //     }
// // };
// // Error: fullName does not exist in the object.

// // Corrected code:

// var correctedStudent = {
//     name: "Ayush"
// };

// console.log(correctedStudent["name"]);


// var correctedBook = {
//     title: "JavaScript"
// };

// correctedBook.title = "Python";

// console.log(correctedBook.title);


// var correctedPerson = {
//     name: "Rahul",

//     greet: function () {
//         return "Hello " + this.name;
//     }
// };

// console.log(correctedPerson.greet());

// // Output:
// // Ayush
// // Python
// // Hello Rahul

