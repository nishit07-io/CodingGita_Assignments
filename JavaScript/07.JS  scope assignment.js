// Q1
var city = "Surat";
function display() {
    var country = "India";
    console.log(city);
    console.log(country);
}
display();

// output:
// city is declared in the global scope.
// country is declared inside the display() function, so it has function scope.
// Both variables can be accessed inside display(). The function can access 
// the global variable as well as its own local variable.
// Output:
// Surat
// India

// Q2
var price = 500;
function calculate() {
    var tax = 50;
    console.log(price + tax);
}
calculate();
console.log(price);
// Output:
// 550
// 500
// Explanation:
// price is a global variable with value 500.
// tax is a local variable with value 50.
// The function adds both values and prints 550.
// Outside the function, price can still be accessed because it is global.

// Q3
var college = "ABC College";
function student() {
    var name = "Rahul";
    var age = 20;
}
function teacher() {
    var subject = "JavaScript";
}
// Variable - Scope
// college - Global scope
// name - Function scope
// age - Function scope
// subject - Function scope
// Explanation:
// college is declared outside all functions, so it is global. The other 
// variables are declared inside functions, so they are function-scoped.

// Q4
function first() {
    var number = 100;
}
function second() {
    // console.log(number); // Throws ReferenceError: number is not defined
}
first();
second();
// Output:
// ReferenceError: number is not defined
// Explanation:
// The variable number is declared inside the first() function. It is a local 
// variable and cannot be accessed inside another function such as second().

// Q5
var city = "Surat";

function displayQ5() {
    var country = "India";
    console.log(city);
    console.log(country);
}
displayQ5();
console.log(city);
// Output:
// Surat
// India
// Surat
// Explanation:
// city is a global variable, so it can be accessed both inside and outside the 
// function. country is a local variable, so it can only be accessed inside display().

//  Q6
var game = "Cricket";
function play() {
    console.log("I like " + game);
}
play();
console.log(game);
// Output:
// I like Cricket
// Cricket
// Explanation:
// The variable game is declared globally. Therefore, it can be accessed inside 
// the play() function and also outside the function.

// Q7
var language = "English";
function showLanguage() {
    console.log(language);
}
function changeLanguage() {
    language = "Gujarati";
}
showLanguage();
changeLanguage();
showLanguage();
console.log(language);
// Output:
// English
// Gujarati
// Gujarati
// Explanation:
// First, showLanguage() prints English.
// Then, changeLanguage() changes the global variable to Gujarati.
// The second call to showLanguage() prints Gujarati.
// The final statement also prints Gujarati.
// The value changes because changeLanguage() updates the global variable directly.

// Q8
function displayMarks() {
    console.log(marks);
}
var marks = 75;
displayMarks();
//  Output:
// 75
// Explanation:
// There is no error. The variable marks is declared globally. The function is 
// called after the variable has been assigned the value 75, so it can access 
// and print that value.

// Q9
var color = "Red";
function showColor() {
    var message = "Favorite color: ";
    console.log(message + color);
}
showColor();
console.log(color);
console.log(message);
// Output:
// Favorite color: Red
// Red
// ReferenceError: message is not defined
// Explanation:
// color is a global variable, so it can be accessed inside and outside the function.
// message is a local variable declared inside showColor().
// The last statement causes a ReferenceError because message cannot be accessed 
// outside its function.


// Q10
var school = "Sunrise School";
function showSchool() {
    console.log(school);
}
function updateSchool() {
    school = "Green Valley School";
}
showSchool();
updateSchool();
showSchool();
console.log(school);
// Output:
// Sunrise School
// Green Valley School
// Green Valley School
// Explanation:
// school is a global variable. The showSchool() function displays its value, 
// while updateSchool() changes its value. The updated value can be accessed 
// outside the functions as well.

// Q11
function calculateTotal() {
    var first = 100;
    var second = 200;
    console.log(first + second);
}
calculateTotal();
console.log(first); 
// Output:
// 300
// ReferenceError: first is not defined
// Explanation:
// first and second are local variables declared inside calculateTotal(). 
// Their values can be accessed inside the function only. The last statement 
// causes an error because first is not available outside the function.


// Q12
function employee() {
    var salary = 30000;
}
employee();
console.log(salary);
// Output:
// ReferenceError: salary is not defined
// Explanation:
// The variable salary is declared inside the employee() function. It has 
// function scope, so it cannot be accessed outside the function.


// Q13
var number = 15;
function test() {
    var number = 25;
    console.log(number);
}
test();
console.log(number);
// Output:
// 25
// 15
// Explanation:
// There are two different variables named number.
// The global variable has value 15.
// The local variable inside test() has value 25.
// The local variable does not change the global variable because both variables 
// have separate scopes.


// Q14
function calculateQ14() {
    var result = 40;
    result = result + 10;
    console.log(result);
}
calculateQ14();
calculateQ14();
// Output:
// 50
// 50
// Explanation:
// Each time calculate() is called, a new local variable result is created.
// Its initial value is 40.
// The value becomes 50 after adding 10.
// The local variable does not remain accessible after the function finishes executing.


// Q15
function calculateArea() {
    var length = 8;
    var width = 4;
    var area = length * width;
    console.log("Area of rectangle:", area);
}
calculateArea();
// Output:
// Area of rectangle: 32
// Explanation:
// length, width, and area are local variables. They can only be accessed inside 
// the calculateArea() function.

// Q16
if (10 > 5) {
    var result = "Success";
}
console.log(result);
// Output:
// Success
// Explanation:
// The var keyword does not provide block scope. Therefore, the variable result 
// can be accessed outside the if block.

// Q17
var numberQ17 = 1;
if (true) {
    var numberQ17 = 2;
}
console.log(numberQ17);
// Output:
// 2
// Explanation:
// The var keyword does not create a separate variable inside the if block. Both 
// declarations refer to the same function-scoped or global variable. Therefore, 
// its value becomes 2.

// Q18
var message = "Start";
{
    var message = "End";
}
console.log(message);
// Output:
// End
// Explanation:
// A standalone block does not create a separate scope for variables declared 
// with var. Therefore, the second assignment changes the same variable.

// Q19
if (false) {
    var resultQ19 = 100;
}
console.log(resultQ19);
// Output:
// undefined
// Explanation:
// The var declaration is hoisted to the surrounding scope, but the assignment 
// does not execute because the condition is false. Therefore, result exists 
// with the value undefined.

// Q20
if (true) {
    let secret = "Hidden";
    console.log(secret);
}
// Output:
// Hidden
// Explanation:
// The let keyword provides block scope. Therefore, secret can only be accessed 
// inside the if block. If we try to access it outside the block, a ReferenceError occurs.

// Q21
for (var numberQ21 = 2; numberQ21 <= 6; numberQ21 += 2) {
    console.log(numberQ21);
}
console.log("Final:", numberQ21);
// Output:
// 2
// 4
// 6
// Final: 8
// Explanation:
// The loop prints 2, 4, and 6. After the last iteration, number becomes 8, and 
// the condition becomes false. Since var does not provide block scope, number 
// can still be accessed after the loop.


// Q22
var count = 10;
for (var count = 1; count <= 3; count++) {
    console.log(count);
}
console.log("Count:", count);
// Output:
// 1
// 2
// 3
// Count: 4
// Explanation:
// The loop uses the same count variable because var does not create a separate 
// block-scoped variable. The original value 10 is replaced by 1. After the loop 
// finishes, count becomes 4.

// Q23
var i = 5;
while (i > 2) {
    console.log(i);
    i--;
}
console.log("After loop:", i);
// Output:
// 5
// 4
// 3
// After loop: 2
// Explanation:
// The loop executes three times. The value of i decreases by one in every 
// iteration. Since i is declared using var, it remains accessible after the loop.

// Q24
for (var item = 1; item <= 3; item++) {
    console.log("Item:", item);
}
console.log("Last item:", item);
// Output:
// Item: 1
// Item: 2
// Item: 3
// Last item: 4
// Explanation:
// There is no error. The variable item is declared using var, so it can be 
// accessed outside the loop. After the loop finishes, its value is 4.

// Q25
for (let step = 1; step <= 4; step++) {
    console.log(step);
}
// Output:
// 1
// 2
// 3
// 4
// Explanation:
// The let keyword provides block scope. Therefore, the variable step is accessible 
// only inside the loop. It cannot be accessed outside the loop.

//Q26
function calculateQ26() {
    for (var number = 1; number <= 3; number++) {
        console.log(number * 10);
    }
    console.log("Final:", number);
}
calculateQ26();
// Output:
// 10
// 20
// 30
// Final: 4
// Explanation:
// The loop prints 10, 20, and 30. After the loop, number becomes 4. It can be 
// accessed after the loop because var is function-scoped. However, it cannot 
// be accessed outside the calculate() function.

// Q27
function studentQ27() {
    for (var marks = 60; marks <= 80; marks += 10) {
        console.log(marks);
    }
    console.log(marks);
}
studentQ27();
console.log(marks);
// Output:
// 60
// 70
// 80
// 90
// ReferenceError: marks is not defined
// Explanation:
// The first console.log(marks) works because marks is declared inside the function.
// The second console.log(marks) also works because var is function-scoped and 
// can be accessed after the loop.
// The final console.log(marks) causes a ReferenceError because marks cannot 
// be accessed outside the student() function.

// Q28
function testQ28() {
    var value = 5;
    while (value < 8) {
        console.log(value);
        value++;
    }
    console.log("Final value:", value);
}
testQ28();
// Output:
// 5
// 6
// 7
// Final value: 8
// Explanation:
// The loop executes three times because the values are 5, 6, and 7. When value 
// becomes 8, the condition becomes false and the loop stops.

// Q29
function calculateQ29() {
    for (var i = 1; i <= 2; i++) {
        console.log(i);
    }
}
console.log(i);
calculateQ29();
// Output:
// ReferenceError: i is not defined
// Explanation:
// The variable i is declared inside the calculate() function. It cannot be 
// accessed outside the function. The first console.log(i) causes an error, so 
// the function call is not executed.

// Q30
function printNumbers() {
    for (var i = 1; i <= 5; i++) {
        console.log(i);
    }
    console.log("Final value:", i);
}
printNumbers();
console.log(i);
// Output:
// 1
// 2
// 3
// 4
// 5
// Final value: 6
// ReferenceError: i is not defined
// Explanation:
// The variable i is declared using var inside the function. It can be accessed 
// after the loop but only within the function. Outside the function, it causes 
// a ReferenceError.

// Q31
console.log(score);
var score = 90;
console.log(score);
// Output:
// undefined
// 90
// Explanation:
// avaScript hoists the declaration of score to the top of its scope. Its 
// assignment remains in the original position. Therefore, the first statement 
// prints undefined, and the second prints 90.

// Q32
var a = 10;
function testQ32() {
    console.log(a);
    var a = 20;
    console.log(a);
}
testQ32();
// Output:
// undefined
// 20
// Explanation:
// The local variable a is hoisted to the top of the test() function. Therefore, 
// the first console.log(a) refers to the local variable, whose value is initially 
// undefined. It does not print the global value 10. After assignment, the second 
// statement prints 20.

// Q33
console.log(first);
console.log(second);
var first = 100;
var second = 200;
console.log(first);
console.log(second);
// Output:
// undefined
// undefined
// 100
// 200
// Explanation:
// Both first and second are declared using var. Their declarations are hoisted 
// to the top of the scope, but their assignments are not. Therefore, the first 
// two statements print undefined. After assignment, they print 100 and 200.

// Q34
function calculateQ34() {
    console.log(total);
    var total = 50;
    console.log(total);
}
calculateQ34();
// Output:
// undefined
// 50

// Q35
var priceQ35 = 100;
function showPrice() {
    console.log(priceQ35);
    var priceQ35 = 500;
}
showPrice();
console.log(priceQ35);
// Output:
// undefined
// 100
// Explanation:
// The first console.log() inside the function prints undefined.
// The final console.log() prints 100.
// The local variable price is hoisted to the top of showPrice(). Therefore, the first statement refers to the local variable instead of the global variable.
// The local variable does not change the global variable.

// Q36
sayHello();
function sayHello() {
    console.log("Hello from CodingGita");
}
// Output:
// Hello from CodingGita
// Explanation:
// Function declarations are hoisted completely. This means the function name 
// and its body are available before the function declaration appears in the code. 
// Therefore, we can call sayHello() before writing its declaration.

// Q37
displayQ37();
function displayQ37() {
    console.log("Function is hoisted completely");
}
// Output:
// Function is hoisted completely
// Explanation:
// A function declaration is hoisted completely, including its function body. A 
// var variable declaration is also hoisted, but its assignment is not. Therefore, 
// a function declared this way can be called before its declaration.

// Q38
greet();
var greet = function() {
    console.log("Hi");
};
// Output:
// TypeError: greet is not a function
// Explanation:
// Here, greet is a function expression assigned to a var variable. Only the 
// variable declaration is hoisted, not the function assignment. At the time 
// greet() is called, its value is undefined, so JavaScript produces a TypeError.

// Q39
console.log(typeof myFunc);
function myFunc() {
    return "I am hoisted";
}
console.log(myFunc());
// Output:
// function
// I am hoisted
// Explanation:
// The function declaration is hoisted completely. Therefore, typeof myFunc 
// returns function, and the function can be called successfully.

// Q40
var messageQ40 = "Welcome to JavaScript";
showMessage();
function showMessage() {
    console.log(messageQ40);
}
// Output:
// Welcome to JavaScript
// Explanation:
// The function declaration is hoisted completely, so it can be called before its 
// declaration. The function can also access the global variable message.

// Q41
var institute = "CodingGita";
function department() {
    var dept = "CSE";
    function batch() {
        var year = 2025;
        console.log(year);
        console.log(dept);
        console.log(institute);
    }
    batch();
}
department();
// Output:
// 2025
// CSE
// CodingGita
// Explanation:
// The scope chain allows an inner function to access variables from its outer 
// functions and global scope.
// year is found in the batch() function.
// dept is found in the department() function.
// institute is found in the global scope.

// Q42
var globalVar = "I am global";
function outer() {
    var outerVar = "I am outer";
    function inner() {
        console.log(globalVar);
        console.log(outerVar);
        // console.log(innerVar); // Throws ReferenceError: innerVar is not defined
    }
    inner();
}
outer();
// Output:
// I am global
// I am outer
// ReferenceError: innerVar is not defined
// Explanation:
// globalVar is found in the global scope.
// outerVar is found in the outer function's scope.
// innerVar is not declared in the inner function, outer function, or global scope.
// Therefore, the third console.log() causes a ReferenceError.

// Q4
var aQ43 = 1;
function level1() {
    var b = 2;
    function level2() {
        var c = 3;
        function deep() {
            console.log(aQ43, b, c);
        }
        deep();
    }
    level2();
}
level1();
// Output:
// 1 2 3

// Q44
var x = "global";
function firstQ44() {
    var x = "first";
    function second() {
        console.log(x);
    }
    second();
}
firstQ44();
console.log(x);
// Output:
// first
// global
// Explanation:
// Inside second(), JavaScript searches for x in its own scope and then in the 
// outer scope. It finds the local variable x = "first". Outside the function, 
// the global variable x = "global" is accessed.

// Q45
var globalName = "Global Variable";
function outerQ45() {
    var middleName = "Middle Variable";
    function middle() {
        var innerName = "Inner Variable";
        function inner() {
            console.log(innerName);
            console.log(middleName);
            console.log(globalName);
        }
        inner();
    }
    middle();
}
outerQ45();


// Q46
var scoreQ46 = 50;
function testQ46() {
    var scoreQ46 = 90;
    console.log(scoreQ46);
}
testQ46();
console.log(scoreQ46);
// Output:
//    90
//    50

// Q47
var name = "Global Name";
function show() {
    var name = "Local Name";
    console.log(name);
}
show();
console.log(name);
// Output:
//    Local Name
//    Global Name

// Q48
var value = 10;
function update() {
    value = 20;
    console.log(value);
}
update();
console.log(value);


// Q49
var colorQ49 = "Blue";
function changeColor() {
    var colorQ49 = "Red";
    console.log("Inside:", colorQ49);
}
changeColor();
console.log("Outside:", colorQ49);
// Output:
//    Inside: Red
//    Outside: Blue

// Q50
var marksQ50 = 70;
function studentQ50() {
    var marksQ50 = 95;
    console.log("Inside function:", marksQ50);
}
studentQ50()
console.log("Outside function:", marksQ50);
// Output:
//    Inside function: 95
//    Outside function: 70

// Q51
function outerQ51() {
    var teacher = "Kartik Sir";
    function inner() {
        var student = "Jenil";
        console.log(student);
        console.log(teacher);
    }
    inner();
}
outerQ51();
// Output:
//    Jenil
//    Kartik Sir

// Q52
function parent() {
    var a = "Parent";
    function child() {
        var b = "Child";
        function grandchild() {
            var c = "Grandchild";
            console.log(a);
            console.log(b);
            console.log(c);
        }
        grandchild();
    }
    child();
}
parent();
// Output:
//    Parent
//    Child
//    Grandchild

// Q53
function outerQ53() {
    var secret = "Hidden";
    function inner() {
        console.log(secret);
    }
    inner();
}
// inner(); // Calling it here throws ReferenceError: inner is not defined
outerQ53();


// Q54
   
function createMessage() {
    var greeting = "Hello";
    function show() {
        console.log(greeting + " students");
    }
    return show;
}
var messageFunc = createMessage();
messageFunc();
// Output:
//    Hello students

// Q55
function studentInfo() {
    var name = "Jenil";
    var course = "B.Tech";
    function display() {
        console.log("Name:", name);
        console.log("Course:", course);
    }
    display();
}
studentInfo();
// Output:
//    Name: Jenil
//    Course: B.Tech

// Q56
function testQ56() {
    let x = 100;
    console.log(x);
}
testQ56();
// Output:
//    In a non-strict JavaScript script: 100
//    Corrected Program Output:
//    100

// Q57
if (true) {
    var xQ57 = 20;
}
console.log(xQ57);
// Output:
//    20

// Q58
console.log(aQ58);
var aQ58 = 10;
// Output:
//    undefined

// Q59
var xQ59 = 10;
var xQ59 = 20;
console.log(xQ59);
// Output:
//    20

// Q60
function calculateQ60() {
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        total = total + i;
    }
    console.log(total);
}
calculateQ60();
// Output:
//    15