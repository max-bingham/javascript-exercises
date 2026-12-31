const fibonacci = function(n) {
    let lastTwo = {
        previous: 0,
        current: 1,
    };
    if (Number.isInteger(n) && n > 0) {
        for (let i = 1; i < n; i++) {
            let next = lastTwo.previous + lastTwo.current;
            lastTwo.previous = lastTwo.current;
            lastTwo.current = next;
        };
        return lastTwo.current;
    } else { return "OOPS" }

};

// Do not edit below this line
module.exports = fibonacci;
