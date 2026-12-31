const palindromes = function (string) {
    const stringArray = Array.from(
        string.toLowerCase().replaceAll(" ", "").replace(/[^\w\s]|_/g, '')
    );
    const originalStringArray = stringArray.slice();
    stringArray.reverse();
    if (stringArray.join("") == originalStringArray.join("")) {
        return true;
    } else {return false;}
};

// Do not edit below this line
module.exports = palindromes;
