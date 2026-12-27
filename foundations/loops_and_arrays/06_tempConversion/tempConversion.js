// Convert between Celsius and Fahrenheit to one decimal place
// C = (F - 32)*(5/9)
// F = 1.8*C + 32
// Number.toFixed(n) takes Number and rounds it to n decimal places (0-100) and returns as string
// Can also use Math.round(Number) which rounds to the nearest integer (*10, round, then /10)

const convertToCelsius = function(fahrenheit) {
  return Number(((5 / 9)*(fahrenheit - 32)).toFixed(1))
};

const convertToFahrenheit = function(celsius) {
  return Number(((1.8 * celsius) + 32).toFixed(1))
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
