// properties .name, .yearOfBirth, .yearOfDeath
const findTheOldest = function(peopleList) {
    const getAge = function(person) {
        if (person.yearOfDeath) {
            return (person.yearOfDeath - person.yearOfBirth);
        } else {
            return (2026 - person.yearOfBirth);
        }
    };
    const peopleAges = peopleList.map(person => getAge(person));
    const peopleAgesOrdered = peopleAges.slice().sort((a,b) => (b - a));
    return peopleList[peopleAges.findIndex(age => age == peopleAgesOrdered[0])];
};

// Do not edit below this line
module.exports = findTheOldest;
