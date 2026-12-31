const add = function(x, y) {
	return (x + y);
};

const subtract = function(x , y) {
	return (x - y);
};

const sum = function(arr) {
	return arr.reduce((sum, number) => sum + number, 0);
};

const multiply = function(arr) {
  return arr.reduce((product, number) => product * number, 1);
};

const power = function(base, exponent) {
	return (base**exponent);
};

const factorial = function(n) {
	let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
