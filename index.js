const brunch = [
  { name: "avocado toast", price: 12.99 },
  { name: "eggs benedict", price: 14.49 },
  { name: "pancakes with maple syrup", price: 10.99 },
  { name: "breakfast burrito", price: 13.59 },
  { name: "french toast", price: 11.99 },
  { name: "omelette with vegetables", price: 12.49 },
  { name: "smoked salmon bagel", price: 15.99 },
  { name: "belgian waffles", price: 10.49 },
  { name: "shakshuka", price: 13.99 },
  { name: "chia pudding with berries", price: 9.99 },
];
console.table(brunch);

// This is the map array in which shows users what is on the menu
const itemNames = brunch.map(item => item.name)
console.log(itemNames)

// Users can search through here 
const searchName = "french toast"

//This will find the items the users are looking for 
const foundBrunch = brunch.find (product => product.name === searchName);
if (foundBrunch){
  console.log(`Item found: ${foundBrunch.name} will cost you $${foundBrunch.price}`);
} else { console.log("Product not found");
}

// This is a filter in price
const maxPrice = 12;
const foodSpecial = brunch.filter (item => item.price < maxPrice)
console.log(foodSpecial);

// This is the calculation in reduce
const totalCost = brunch.reduce ((total, item) => {
  return total + item.price;
}, 0);
console.log(totalCost);





