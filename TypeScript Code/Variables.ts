// Variable: container which can hold/ store some data.
// keywords var, let, const
// var - functional scope, can be changed
// let - block scoped, can be changed
// const - block scoped, cannot be changed
// syntax - keyword variableName:datatype(optional)=value
// e.g. let age:number = 30

// primitive data types:
// string, number, boolean, bigint, symbol, null, undefined
// non primitive data types
// Array: number[] or Array<string>, Tuple: [string, number], Enum, Object, Interface, Type Alias
// special types:
// any, unknown, void, never
// advanced tye cominations
// union types (|): string|number, intersection type(&)

/* let data: number = 10;
console.log(
  "type of data variable " + typeof data,
  " value of data variable: " + data,
); */

/* 
1) Premitive data types
- Number
- String 
- Boolean
- Null
- Undefined
- Any 
- Union Type
- Void

2) Non Premitive data types
- Array
- Class
- Function
- Interface
- Tuple, etc
*/

// 1. Number Type: represent both integer and floating point numbers

/* let age: number = 25;
let price: number = 25.5;
let big: number = 3282383939;

console.log("Age: ", age);
console.log("Price: ", price);
console.log("Big Number: ", big); */

// 2. String Type: i) Single quote (''), Double quote (""), Backtick (``)
/* 
let firstName: string = "Pankaj";
let lastName: string = "Kulsange";
let greeting: string = `Hello ${firstName} ${lastName}`;
console.log(greeting); */

// 3. Boolean Type: i) true ii) false
/* 
let isStudent: boolean = false;
let isEmployee: boolean = true;
console.log(`Pankja is student ${isStudent}, is employee ${isEmployee}`); */

// 4. Null & Undefined: Special types for absence of value

// let emptyValue: null = null;
// let notAssigned: undefined = undefined;
// console.log(emptyValue, notAssigned);

// 5. Any type:

// let value: any = "Welcome";
// console.log(typeof value);
// value = 100;
// console.log(typeof value);
// value = true;
// console.log(typeof value);

// 6. Union type: combine multiple types ( | ) number or string or boolean
/* let id: number | string | boolean = 90;
console.log(typeof id);
id = "AB123";
console.log(typeof id); */

// 7. Void type: for function don't return anything
/* function sum(): void {
  console.log(10 + 20);
}
function sub(): number {
  return 20 - 10;
}
sum();
console.log(sub()); */
