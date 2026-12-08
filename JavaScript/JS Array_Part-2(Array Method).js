// Assignment: Array Methods in JavaScript


// Section 1: push()


// Q1. Create an array of 3 colors. Add two more colors.

var colors = ["Red", "Blue", "Green"];

colors.push("Yellow", "Black");

console.log(colors);

// Output:
// ["Red", "Blue", "Green", "Yellow", "Black"]


// Q2. Start with an empty array and add 5, 10 and 15.

var numbers = [];

numbers.push(5);
numbers.push(10);
numbers.push(15);

console.log(numbers);

// Output:
// [5, 10, 15]


// Q3. Add Eraser and Scale using a single push() call.

var stationery = ["Pen", "Book"];

stationery.push("Eraser", "Scale");

console.log(stationery);

// Output:
// ["Pen", "Book", "Eraser", "Scale"]


// Q4. push() adds new elements at the end of an array.


// Q5.  Yes, push() modifies the original array by adding elements at its end.



// Section 2: pop()


// Q1. Create an array of 5 numbers. Use pop() twice.

var values = [10, 20, 30, 40, 50];

var removedValue1 = values.pop();
var removedValue2 = values.pop();

console.log("Modified array:", values);
console.log("First removed value:", removedValue1);
console.log("Second removed value:", removedValue2);

// Output:
// Modified array: [10, 20, 30]
// First removed value: 50
// Second removed value: 40


// Q2. Remove the last element from the colors array.

var colorList = ["Red", "Blue", "Green"];

var removedColor = colorList.pop();

console.log("Array:", colorList);
console.log("Removed element:", removedColor);

// Output:
// Array: ["Red", "Blue"]
// Removed element: Green


// Q3. Store the returned value of pop() in a variable.

var prices = [100, 200, 300, 400];

var removedPrice = prices.pop();

console.log("Removed value:", removedPrice);
console.log("Array:", prices);

// Output:
// Removed value: 400
// Array: [100, 200, 300]


// Q4. pop() returns the last element removed from the array.


// Q5.  It returns undefined because there is no element to remove.

var emptyValues = [];

console.log(emptyValues.pop());

// Output:
// undefined



// Section 3: unshift()


// Q1. Add HTML at the beginning of the array.

var languages = ["CSS", "JavaScript"];

languages.unshift("HTML");

console.log(languages);

// Output:
// ["HTML", "CSS", "JavaScript"]


// Q2. Add 5 and 10 at the beginning.

var marks = [20, 30];

marks.unshift(5, 10);

console.log(marks);

// Output:
// [5, 10, 20, 30]


// Q3. Add three city names one by one.

var cities = [];

cities.unshift("Ahmedabad");
cities.unshift("Surat");
cities.unshift("Rajkot");

console.log(cities);

// Output:
// ["Rajkot", "Surat", "Ahmedabad"]

// Explanation: Every new element is added at the beginning,
// so the order changes with each unshift() call.


// Q4. unshift() adds new elements at the beginning of an array.


// Q5.  Yes, unshift() can add multiple elements in one call.
// Example: arr.unshift(10, 20);



// Section 4: shift()


// Q1. Remove the first city from an array.

var cityNames = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

var removedCity = cityNames.shift();

console.log("Remaining cities:", cityNames);
console.log("Removed city:", removedCity);

// Output:
// Remaining cities: ["Surat", "Rajkot", "Vadodara"]
// Removed city: Ahmedabad


// Q2. Call shift() twice.

var numberList = [10, 20, 30, 40];

var firstRemoved = numberList.shift();
var secondRemoved = numberList.shift();

console.log("Final array:", numberList);
console.log("First removed:", firstRemoved);
console.log("Second removed:", secondRemoved);

// Output:
// Final array: [30, 40]
// First removed: 10
// Second removed: 20


// Q3. Store the first removed element in a variable.

var fruits = ["Apple", "Banana", "Mango"];

var firstFruit = fruits.shift();

console.log("Removed fruit:", firstFruit);
console.log("Remaining array:", fruits);

// Output:
// Removed fruit: Apple
// Remaining array: ["Banana", "Mango"]


// Q4.  shift() removes the first element, while pop() removes
// the last element of an array.


// Q5.  shift() returns the element that was removed
// from the beginning of the array.


// Section 5: indexOf()


// Q1. Find the index of an existing and a missing fruit.

var fruitNames = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Kiwi"];

console.log(fruitNames.indexOf("Mango"));
console.log(fruitNames.indexOf("Pineapple"));

// Output:
// 2
// -1


// Q2. Find the index of B.

var letters = ["A", "B", "C", "B", "D"];

console.log(letters.indexOf("B"));

// Output:
// 1


// Q3. Find the index of a student name.

var studentNames = ["Jenil", "Mahir", "Ayush", "Arjun"];

console.log(studentNames.indexOf("Ayush"));

// Output:
// 2


// Q4.  It returns -1.


// Q5.  indexOf() returns the index of the first occurrence.


// Section 6: lastIndexOf()


// Q1. Find the last occurrence of a repeated element.

var repeatedNames = ["Jenil", "Mahir", "Jenil", "Arjun", "Jenil"];

console.log(repeatedNames.lastIndexOf("Jenil"));

// Output:
// 4


// Q2. Find the last index of Y and X.

var characters = ["X", "Y", "Z", "Y", "X"];

console.log("Last index of Y:", characters.lastIndexOf("Y"));
console.log("Last index of X:", characters.lastIndexOf("X"));

// Output:
// Last index of Y: 3
// Last index of X: 4


// Q3. Find the last index of a repeated number.

var numberArray = [10, 20, 30, 20, 50];

console.log(numberArray.lastIndexOf(20));

// Output:
// 3


// Q4.  indexOf() finds the first occurrence, while lastIndexOf()
// finds the last occurrence of an element.


// Q5.  When an element appears multiple times and we need
// the position of its last occurrence.


// Section 7: includes()

// Q1. Check whether a friend's name is present.

var friends = ["Jenil", "Mahir", "Arjun", "Krishna"];

if (friends.includes("Mahir")) {
    console.log("Mahir is present in the list.");
} else {
    console.log("Mahir is not present in the list.");
}

// Output:
// Mahir is present in the list.


// Q2. Check whether 33 and 55 are present.

var numberValues = [11, 22, 33, 44];

console.log(numberValues.includes(33));
console.log(numberValues.includes(55));

// Output:
// true
// false


// Q3. Check for existing and missing subjects.

var subjects = ["JavaScript", "Python", "HTML", "CSS"];

console.log(subjects.includes("Python"));
console.log(subjects.includes("Java"));

// Output:
// true
// false


// Q4.  It returns true if the element is present and false
// if the element is not present.


// Q5.  Yes, it works for both numbers and strings.
// The value and data type must match.



// Section 8: reverse()


// Q1. Reverse an array of 5 numbers.

var numberSequence = [10, 20, 30, 40, 50];

console.log("Before:", numberSequence);

numberSequence.reverse();

console.log("After:", numberSequence);

// Output:
// Before: [10, 20, 30, 40, 50]
// After: [50, 40, 30, 20, 10]


// Q2. Reverse the letters array.

var alphabet = ["A", "B", "C", "D"];

alphabet.reverse();

console.log(alphabet);

// Output:
// ["D", "C", "B", "A"]


// Q3. Reverse an array of city names.

var cityList = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

cityList.reverse();

console.log(cityList);

// Output:
// ["Vadodara", "Rajkot", "Surat", "Ahmedabad"]


// Q4.  No, reverse() modifies the original array.


// Q5. In-place means the method changes the original array
// instead of creating a separate new array.



// Section 9: sort() - Basic Version

// Q1. Sort student names alphabetically.

var studentList = ["Yashvi", "Arjun", "Jenil", "Mahir", "Krishna"];

studentList.sort();

console.log(studentList);

// Output:
// ["Arjun", "Jenil", "Krishna", "Mahir", "Yashvi"]


// Q2. Sort the animal names.

var animals = ["Dog", "Cat", "Elephant", "Ant"];

animals.sort();

console.log(animals);

// Output:
// ["Ant", "Cat", "Dog", "Elephant"]


// Q3. Sort the numbers using basic sort().

var numberSorting = [40, 100, 5, 25];

numberSorting.sort();

console.log(numberSorting);

// Output:
// [100, 25, 40, 5]


// Q4.  By default, sort() converts elements to strings and
// compares them alphabetically (lexicographically), not numerically.


// Q5.  Yes, sort() modifies the original array.



// Section 10: join()


// Q1. Join programming languages using " | ".

var programmingLanguages = ["JavaScript", "Python", "Java", "C++"];

var languageString = programmingLanguages.join(" | ");

console.log(languageString);

// Output:
// JavaScript | Python | Java | C++


// Q2. Join HTML, CSS and JavaScript using " - ".

var webLanguages = ["HTML", "CSS", "JavaScript"];

console.log(webLanguages.join(" - "));

// Output:
// HTML - CSS - JavaScript


// Q3. Join three favorite subjects using " / ".

var favoriteSubjects = ["Computer Science", "Mathematics", "English"];

console.log(favoriteSubjects.join(" / "));

// Output:
// Computer Science / Mathematics / English


// Q4.  JavaScript uses a comma (,) as the default separator.


// Q5. join() returns a string, not an array.



// Section 11: concat()


// Q1. Combine two arrays and print the original arrays.

var firstArray = [10, 20, 30];
var secondArray = [40, 50, 60];

var combinedArray = firstArray.concat(secondArray);

console.log("New array:", combinedArray);
console.log("First original array:", firstArray);
console.log("Second original array:", secondArray);

// Output:
// New array: [10, 20, 30, 40, 50, 60]
// First original array: [10, 20, 30]
// Second original array: [40, 50, 60]


// Q2. Combine arr1 and arr2.

var arr1 = [1, 2];
var arr2 = [3, 4];

var resultArray = arr1.concat(arr2);

console.log(resultArray);

// Output:
// [1, 2, 3, 4]


// Q3. Combine three arrays using one concat() call.

var arrayOne = [10, 20];
var arrayTwo = [30, 40];
var arrayThree = [50, 60];

var finalArray = arrayOne.concat(arrayTwo, arrayThree);

console.log(finalArray);

// Output:
// [10, 20, 30, 40, 50, 60]


// Q4.  No, concat() creates and returns a new array.The original arrays remain unchanged.


// Q5.  Yes, we can pass multiple arrays in one concat() call.



// Section 12: slice()


// Q1. Extract elements from index 2 to index 5.

var numbersSlice = [5, 10, 15, 20, 25, 30];

var extractedValues = numbersSlice.slice(2, 5);

console.log(extractedValues);

// Output:
// [15, 20, 25]

// Explanation: The starting index is included,
// but the ending index is not included.


// Q2. Use slice(1, 4) and print both arrays.

var originalArray = [10, 20, 30, 40, 50];

var slicedArray = originalArray.slice(1, 4);

console.log("New array:", slicedArray);
console.log("Original array:", originalArray);

// Output:
// New array: [20, 30, 40]
// Original array: [10, 20, 30, 40, 50]


// Q3. Extract the first three elements.

var numberGroup = [11, 22, 33, 44, 55, 66];

var firstThree = numberGroup.slice(0, 3);

console.log(firstThree);

// Output:
// [11, 22, 33]


// Q4.  No, slice() returns a new array and leaves the original unchanged.


// Q5. slice() extracts elements from the starting index
// to the end of the array.



// Section 13: splice()


// Q1. Insert Krishna between Jenil and Mahir.

var names = ["Jenil", "Mahir", "Arjun"];

names.splice(1, 0, "Krishna");

console.log(names);

// Output:
// ["Jenil", "Krishna", "Mahir", "Arjun"]

// Explanation: Index 1 is the insertion position.
// 0 means no existing elements will be removed.


// Q2. Remove two elements from index 1 and insert a new number.

var valuesArray = [10, 20, 30, 40, 50];

valuesArray.splice(1, 2, 25);

console.log(valuesArray);

// Output:
// [10, 25, 40, 50]

// Explanation: Starting from index 1, two elements (20 and 30)
// are removed and 25 is inserted at that position.


// Q3. Replace 200 with 250.

var pricesArray = [100, 200, 300];

pricesArray.splice(1, 1, 250);

console.log(pricesArray);

// Output:
// [100, 250, 300]


// Q4.  slice() extracts elements without changing the original array.
// splice() can add, remove or replace elements and changes the original array.


// Q5.  Yes, splice() modifies the original array.


// Section 14: toString()


// Q1. Convert favorite movies into a string.

var movies = ["Inception", "Interstellar", "Avatar", "Joker"];

var movieString = movies.toString();

console.log(movieString);

// Output:
// Inception,Interstellar,Avatar,Joker


// Q2. Convert numbers into a string.

var numberArray = [1, 2, 3, 4];

var numberString = numberArray.toString();

console.log(numberString);

// Output:
// 1,2,3,4


// Q3. Convert subject names into a string.

var subjectNames = ["Physics", "Chemistry", "Mathematics"];

console.log(subjectNames.toString());

// Output:
// Physics,Chemistry,Mathematics


// Q4.  Both convert array elements into a string. toString() uses commas as separators by default,
// while join() allows us to choose our own separator.


// Q5.  It uses a comma (,) by default.



// Section 15: fill()


// Q1. Fill an array of 6 numbers with 10.

var numberList = [1, 2, 3, 4, 5, 6];

numberList.fill(10);

console.log(numberList);

// Output:
// [10, 10, 10, 10, 10, 10]


// Q2. Fill the array with 0.

var valuesList = [1, 2, 3, 4, 5];

valuesList.fill(0);

console.log(valuesList);

// Output:
// [0, 0, 0, 0, 0]


// Q3. Fill an array of 4 elements with Hello.

var greetings = ["A", "B", "C", "D"];

greetings.fill("Hello");

console.log(greetings);

// Output:
// ["Hello", "Hello", "Hello", "Hello"]


// Q4.  Yes, fill() modifies the original array.


// Q5.  Yes, fill() accepts a starting index and an ending index.
// The starting index is included and the ending index is excluded.

var partialArray = [1, 2, 3, 4, 5, 6];

partialArray.fill(0, 1, 4);

console.log(partialArray);

// Output:
// [1, 0, 0, 0, 5, 6]

