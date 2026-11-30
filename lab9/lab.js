// task 1
let vegetables = ["carrot", "potato"];
vegetables.push("tomato");
vegetables.push("cucumber");
vegetables.pop();
console.log(vegetables);

// task 2
let nums = [10, 10, 20, 30, 30, 40];
let unique_nums = new Set(nums);
console.log(unique_nums);

// task 3
function getSqrt(n) {
  return Math.sqrt(n);
}
console.log(getSqrt(4));

// task 4
function listProperties(obj) {
  let values = [];
  for (const key in obj) {
    values.push(obj[key]);
  }
  return values;
}

// task 5
function checkType(value) {
  return typeof value;
}
console.log(checkType(true));

// task 6
const teacher = {
  name: "Alice",
  subject: "Math",
  years: 5,
};
delete teacher.subject;
console.log(teacher);

// task 7
function getProperty(obj, key) {
  return obj[key];
}

// task 8
function getCarColor(car) {
  return car.color;
}

// task 9
function roundNumber(num) {
  return Math.round(num);
}

//task 10
const date = new Date("2023-05-15");
console.log(date.getFullYear());

// task 11
function isArray(data) {
  return Array.isArray(data);
}

// task 12
let person = { name: "Alice" };
let greeting = "Hello";
person.name = "Bob";
greeting = "Hi";
console.log(person.name, greeting);

// task 13
let student = {};
student["grade"] = "A";
console.log(student);

// task 14
const cities = new Map([
  ["Paris", 2131000],
  ["London", 8982000],
  ["Berlin", 3769000],
]);
console.log(cities.get("Paris"), cities.get("London"), cities.get("Berlin"));

// task 15
function getSetElements(set) {
  return Array.from(set);
}
