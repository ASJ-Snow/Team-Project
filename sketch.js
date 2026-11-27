"use strict"

let product = [];
let catalogue;
let shoppingCart;
let userRestrictions = [];
let user;


const gui = new lil.GUI();

// need to change from zonairas login initial values
const params = {
  budget: 30,
  vegan: false,
  vegetarian: false,
  glutenFree: false,
  lactoseIntolerant: false,
  peanutAllergy: false
};


async function setup() {
  createCanvas(820, 800);

  let priceFolder = gui.addFolder("Budget Slider")
  priceFolder.add(params, "budget", 1, 50, 0.1).name("Set Price Range");
  
  let restFolder = gui.addFolder("Dietary Restictions");
  restFolder.add(params, "vegan").name("Vegan")
  restFolder.add(params, "vegetarian").name("Vegetarian")
  restFolder.add(params, "glutenFree").name("Gluten-Free")
  restFolder.add(params, "lactoseIntolerant").name("Lactose Intolerant")
  restFolder.add(params, "peanutAllergy").name("Peanut Allergy")

  
  let appleImage = await loadImage("images/apple.png");
  product.push(new Product("Apples", 2.99, [], appleImage));

  let carrotImage = await loadImage("images/carrot.png");
  product.push(new Product("Carrots", 1.99, [], carrotImage));

  let steakImage = await loadImage("images/steak.png");
  product.push(
    new Product("Steak", 14.99, ["vegan", "vegetarian"], steakImage)
  );

  let cookieImage = await loadImage("images/cookie.png");
  product.push(
    new Product(
      "Cookies",
      2.99,
      ["vegan", "peanut allergy", "gluten free"],
      cookieImage
    )
  );

  let milkImage = await loadImage("images/milk.png");
  product.push(
    new Product("Milk", 4.99, ["lactose intolerant", "vegan"], milkImage)
  );

  let eggsImage = await loadImage("images/eggs.png");
  product.push(new Product("Eggs x 12", 3.99, ["vegan"], eggsImage));

  let breadImage = await loadImage("images/bread.png");
  product.push(
    new Product("Fresh Bread", 3.99, ["gluten free", "vegan"], breadImage)
  );

  let cheddercheeseImage = await loadImage("images/cheddercheese.png");
  product.push(
    new Product(
      "Chedder Cheese",
      5.99,
      ["lactose intolerant", "vegan"],
      cheddercheeseImage
    )
  );

  let porkImage = await loadImage("images/pork.png");
  product.push(
    new Product("Pork Chops", 13.99, ["vegan", "vegetarian"], porkImage)
  );

  let broccoliImage = await loadImage("images/broccoli.png");
  product.push(new Product("Broccoli", 2.99, [], broccoliImage));

  let peanutbutterImage = await loadImage("images/peanutbutter.png");
  product.push(
    new Product("Peanut Butter", 5.99, ["peanut allergy"], peanutbutterImage)
  );

  let orangejuiceImage = await loadImage("images/orangejuice.png");
  product.push(new Product("Orange Juice", 3.99, [], orangejuiceImage));

  catalogue = new Catalogue(product);
  shoppingCart = new ShoppingCart();
  user = new User("Alex", []);
}


function updateRestrictions() {
  userRestrictions = [];
  
  if (params.vegan) {
    userRestrictions.push("vegan")
  }
  if (params.vegetarian) {
    userRestrictions.push("vegetarian")
  }
  if (params.glutenFree) {
    userRestrictions.push("gluten free")
  }
  if (params.lactoseIntolerant) {
    userRestrictions.push("lactose intolerant")
  }
  if (params.peanutAllergy) {
    userRestrictions.push("peanut allergy")
  }
}


function draw() {
  background(158, 207, 147);
  
  updateRestrictions();
  catalogue.filterProducts(userRestrictions, params.budget);
  catalogue.displayProducts();
}
