// e.g. 1: Named function with no parameters and no return type
/* function display(): void {
  console.log("Welcome to TypeScript");
}
display(); */

// e.g. 2: Named function with parameters and return type
/* function addNumber(x: number, y: number): number {
  return x + y;
}
console.log(addNumber(2, 3)); */

// e.g. 3: Named function with rest parameters
/* function addNumber(...nums: number[]): number {
  let i;
  let sum: number = 0;
  for (i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  return sum;
}
console.log(addNumber(2, 3));
console.log(addNumber(4, 5, 6));
console.log(addNumber()); */

// e.g. 4: Named function with rest parameters - multiple types
/* function findElements(...elements: (number | string)[]): number {
  return elements.length;
}
console.log(findElements(3, "john", 2, 1, "scott")); */

// e.g. 5: Named function with optional parameters
/* function displayDetails(id: number, name: string, mailID?: string): void {
  console.log("ID: ", id);
  console.log("Name: ", name);
  console.log("Email: ", mailID);
}
displayDetails(123, "Scott", "scott@gmail.com");
displayDetails(124, "John"); */

// e.g. 6. Named function with default parameters
/* function calculateDiscount(price: number, rate: number = 0.5): void {
  let discont: number = price * rate;
  console.log("Discount Amount: ", discont);
}
calculateDiscount(10, 0.3);
calculateDiscount(1000); */

// Anonymous function
// e.g. 1. Anonnymous function
/* let msg = function (): string {
  return "Hello TypeScript";
};
console.log(msg()); */

// e.g. 2. Anonymous function with parameters
/* let multiplication = function (a: number, b: number): number {
  return a * b;
};
console.log(multiplication(5, 2)); */

// e.g. 3. Arrow function with no parameters
/* const greet = (): void => {
  console.log("Hello TypeScript");
};
greet(); */

// e.g. 4. Arrow function with parameters
/* let add = (a: number, b: number): number => {
  return a + b;
};
console.log(add(3, 5)); */

// e.g. 5. Arrow funciton with optinal and default parameters (Rule: optinal parameters should use in the end)
let displayDetails = (
  id: number,
  name: string,
  greeting = "hello",
  mailID?: string,
): void => {
  console.log(
    "id:",
    id,
    "name:",
    name,
    "email:",
    mailID,
    "greeting:",
    greeting,
  );
};
displayDetails(1, "Scott");
displayDetails(2, "John", "john@gmail.com", "hey");
