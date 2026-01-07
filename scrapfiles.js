//Dom Treversing

// navLink.forEach(function (el) {
//   el.addEventListener("click", function (e) {
//     e.preventDefault();
//     const id = this.getAttribute("href");
//     console.log(id);
//     document.querySelector(id).scrollIntoView({ behavior: "smooth" });
//   });
// });

// const h1 = document.querySelector('h1');

// h1.addEventListener('mouseenter', function(e) {
//   alert('addeventListener: Great! You are reading the phrase')
// })

// rgb(255,255,255)

// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1) + min);
// const randomColor = () =>
//   `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`;

// document.querySelector(".nav__link").addEventListener("click", function (e) {
//   this.style.backgroundColor = randomColor();
// });

// document.querySelector(".nav__links").addEventListener("click", function (e) {
//   this.style.backgroundColor = randomColor();
// });

// document.querySelector(".nav").addEventListener("click", function (e) {
//   this.style.backgroundColor = randomColor();
// });



// const Person =  function(name, birthYear) {
//   this.name = name,
//   this.birthYear = birthYear
// }

// const jonas = new Person('Jonas', 1983);
// const maria = new Person('Maria', 1920);
// const femi = new Person('Femi', 1993);

// Person.prototype.calcAge = function() {
//   console.log(2030 - this.birthYear);
// }

// jonas.calcAge()
// maria.calcAge()
// femi.calcAge()

// console.log(jonas.__proto__ === Person.prototype);

// Person.prototype.species = 'Homo-Sapiens';
// console.log(jonas.species, maria.species);


// console.log(jonas.__proto__.__proto__);
// // console.log(jonas.hasOwnProperty(name));
// console.dir(Person.prototype.constructor)

// const Cars = function(brand, color, designYear) {
//   this.brand = brand,
//   this.color = color,
//   this.designYear = designYear 
// }

// const Volvo = new Cars('Volvo', 'Red', 1899);
// console.log(Volvo);

// Cars.prototype.calcYear = function() {
//   console.log(2030 - this.designYear);
// }

// Volvo.calcYear()







// console.log(jonas);
// console.log(maria);
// console.log(femi);


// const Car = function(speed) {
//   this.speed = speed
// }

// Car.prototype.calcAcc = function() {
//   // this.speed +=10
//   console.log(this.speed += 10)
// }

// Car.prototype.calcBrake = function() {
//   this.speed -= 5
//   console.log(this.speed);
// }


// const BMW = new Car(120);
// const Mercedes = new Car(95);

// // Mercedes.calcAcc()
// // Mercedes.calcBrake()
// BMW.calcAcc()
// BMW.calcAcc()
// BMW.calcBrake()


// class Person{
//   constructor(firstname, birthYear) {
//     this.firstname = firstname
//     this.birthYear = birthYear
//     }
  
//   calcAge() {
//     console.log(2043 - this.birthYear);
//   }


// }

// const ire = new Person('Ire', 1943)
// ire.calcAge()
