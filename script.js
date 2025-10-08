// 1. Simple function (ES5)
function print1(msg) {
  console.log(msg);
}
print1("I love JavaScript!!!");

// 2. Function expression
var print2 = function(msg) {
  console.log(msg);
};
print2("I love JavaScript!!!");

// 3. Arrow function (ES6)
const print3 = (msg) => console.log(msg);
print3("I love JavaScript!!!");

// 4. Object method
var printer4 = {
  print: function(msg) {
    console.log(msg);
  }
};
printer4.print("I love JavaScript!!!");

// 5. ES6 Object shorthand method
const printer5 = {
  print(msg) {
    console.log(msg);
  }
};
printer5.print("I love JavaScript!!!");

// 6. Constructor function with prototype (ES5)
function Printer6() {}
Printer6.prototype.print = function(msg) {
  console.log(msg);
};
var p6 = new Printer6();
p6.print("I love JavaScript!!!");

// 7. ES6 Class with method
class Printer7 {
  print(msg) {
    console.log(msg);
  }
}
const p7 = new Printer7();
p7.print("I love JavaScript!!!");

// 8. Immediately Invoked Function Expression (IIFE)
(function(msg) {
  console.log(msg);
})("I love JavaScript!!!");

// 9. Higher-order function
function createPrinter() {
  return function(msg) {
    console.log(msg);
  };
}
const print9 = createPrinter();
print9("I love JavaScript!!!");

