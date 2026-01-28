const a = 12;
const b = 45;

let result = a + b;

console.log("a + b = " + result);

let aPerson = { 
		name: 'Jean',
		age: 35,
		gender: 'masculin',
		interest: ['musique', 'Jeux videos'],
};

// on peut également déclarer et initialiser un objet de la façon suivante :
// let aPerson= new Object();
// aPerson.name = 'Jean';
// aPerson.age = 35;
// aPerson.gender = 'masculin';
// aPerson.interest = ['musique', 'badminton'];

aPerson.sayHello = function() {console.log('Bonjour ! Je suis ' + this.name + '.'); };

aPerson.sayHello();
