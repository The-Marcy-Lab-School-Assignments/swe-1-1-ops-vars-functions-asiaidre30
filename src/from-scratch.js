// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  let area = width * height
  return area;
};
console.log(calculateArea[2, 3])

const isEven = (number) => {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
  // TODO: Return true if the number is even, false if odd
};

const convertToFahrenheit = (celsius) => {
  let farenheit = (celsius * 9 / 5) + 32
  return farenheit
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
};

// String & Variable Functions
const createGreeting = (name) => {
  return `Hello, ${name}!`

  // TODO: Return a greeting string like "Hello, [name]!"
};

const getInitials = (firstName, lastName) => {
  return firstName[0].toUpperCase() + lastName[0].toUpperCase();

};

const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
};

// Function Logic Functions
const getLarger = (num1, num2) => {
  return num1 > num2 ? num1 : num2;
  // TODO: Return the larger of the two numbers
};

const isValidAge = (age) => {
  return age >= 0 && age <= 120;
  // TODO: Return true if age is between 0 and 120, false otherwise
};

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
