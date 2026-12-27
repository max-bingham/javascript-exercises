const sumAll = function(a, b) {
    if ([a, b].every((num) => typeof(num) === 'number' && Number.isInteger(num) && num > 0)) {
        let sum = 0;
        if (a <= b) {
            for (let i = a; i < (b + 1); i++) {
                sum += i;
            }
        } else {
            for (let i = b; i < (a + 1); i++) {
                sum += i;
            }
        } return sum
    } else return ('ERROR')
};

// Do not edit below this line
module.exports = sumAll;
