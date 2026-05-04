//Task 1: Using forEach()

const cities = ["Seattle", "Tokyo", "Paris", "Chicago", "Sydney"];

cities.forEach(function(city) {
  console.log(city.toUpperCase());
});


//Task 2: Transforming with map()

const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(function(num) {
  return num * num;
});

console.log(squares);


//Task 3: Filtering with filter()

const scores = [85, 42, 90, 75, 30, 100];

const highScores = scores.filter(function(score) {
  return score >= 80;
});

console.log(highScores);


//Task 4: Finding with find() and findIndex()

const favoriteFood = ["pizza", "sushi", "tacos", "ramen", "pasta", "curry"];

const firstLongFood = favoriteFood.find(function(food) {
  return food.length > 4;
});

const indexLongFood = favoriteFood.findIndex(function(food) {
  return food.length > 4;
});

console.log(firstLongFood);
console.log(indexLongFood);


//Task 5: Checking Conditions with some() and every()

const temperatures = [72, 88, 91, 67, 84];

const anyAbove90 = temperatures.some(function(temp) {
  return temp > 90;
});

const allAbove50 = temperatures.every(function(temp) {
  return temp > 50;
});

console.log([anyAbove90, allAbove50]);


//Task 6: Reducing with reduce()

let totalBudget = 150;

const prices = [25, 40, 30, 20];

const remainingBudget = prices.reduce(function(budget, price) {
  return budget - price;
}, totalBudget);

console.log(remainingBudget);