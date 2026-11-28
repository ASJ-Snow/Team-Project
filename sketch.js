"use strict";

let product = [];
let catalogue;
let shoppingCart;
let userRestrictions = [];
let user;

let restFolder
let loggedIn = false;
let nameInput;
let loginButton;
let checkBoxes = [];
let r; // r for receipt
let chaching;

const gui = new lil.GUI();

// need to change from login initial values
const params = {
  budget: 30,
  vegan: false,
  vegetarian: false,
  glutenFree: false,
  lactoseIntolerant: false,
  peanutAllergy: false,
};

async function setup() {
  createCanvas(1150, 800);
  r = createGraphics(300,500);

  chaching = await loadSound('chaching.wav');
  
  let priceFolder = gui.addFolder("Budget Slider");
  priceFolder.add(params, "budget", 1, 50, 0.1).name("Set Price Range");

  restFolder = gui.addFolder("Dietary Restictions");
  restFolder.add(params, "vegan").name("Vegan");
  restFolder.add(params, "vegetarian").name("Vegetarian");
  restFolder.add(params, "glutenFree").name("Gluten-Free");
  restFolder.add(params, "lactoseIntolerant").name("Lactose Intolerant");
  restFolder.add(params, "peanutAllergy").name("Peanut Allergy");
  gui.hide();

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
  for(let p of product) {
    p.hide();
  }
  
 //user = new User("Alex", []);
//}
  nameInput = createInput("");
  nameInput.position(400, 220);

   let labels = [
    "Vegan",
    "Vegetarian",
    "Gluten-Free",
    "Lactose Intolerant",
    "Peanut Allergy",
  ];
  for (let i = 0; i < labels.length; i++) {
    let box = createCheckbox(labels[i], false);
    box.position(400, 275 + i * 30);
    checkBoxes.push(box);
  }
   loginButton = createButton("Save & Continue");
  loginButton.position(400, 445);
  loginButton.mousePressed(loginUser);
}

function loginUser() {
  userRestrictions = [];

  if (checkBoxes[0].checked()) {
    params.vegan = true;
    userRestrictions.push("vegan");
  }
  if (checkBoxes[1].checked()) {
    params.vegetarian = true;
    userRestrictions.push("vegetarian");
  }
  if (checkBoxes[2].checked()) {
    params.glutenFree = true;
    userRestrictions.push("gluten free");
  }
   if (checkBoxes[3].checked()) {
    params.lactoseIntolerant = true;
    userRestrictions.push("lactose intolerant");
  }
  if (checkBoxes[4].checked()) {
    params.peanutAllergy = true;
    userRestrictions.push("peanut allergy");
  }

  for (let i = 0; i < checkBoxes.length; i++) {
    checkBoxes[i].hide();
  }
  user = new User(nameInput.value(), userRestrictions);

  for (let i = 0; i < restFolder.controllers.length; i++) {
    restFolder.controllers[i].updateDisplay();
  }

  nameInput.hide();
  loginButton.hide();
  gui.show();
  loggedIn = true;
}

function updateRestrictions() {
  userRestrictions = [];

  if (params.vegan) {
    userRestrictions.push("vegan");
  }
  if (params.vegetarian) {
    userRestrictions.push("vegetarian");
  }
  if (params.glutenFree) {
    userRestrictions.push("gluten free");
  }
  if (params.lactoseIntolerant) {
    userRestrictions.push("lactose intolerant");
  }
  if (params.peanutAllergy) {
    userRestrictions.push("peanut allergy");
   
  }

   user.restrictions = userRestrictions;
}

function draw() {
  background(158, 207, 147);
  if (!loggedIn) {
    fill(247, 247, 220);
    rect(350, 140, 420, 350);

    //store name
    fill(0);
    textSize(40);
    text("Worry Free Pantry", 360, 85);

    
    fill(0);
    textSize(24);
    text("Login", 400, 180);

    textSize(14);
    text("Enter Username:", 400, 210);
    text("Select Dietary Restrictions:", 400, 260);
  } else {

  updateRestrictions();
  catalogue.filterProducts(userRestrictions, params.budget);
  catalogue.displayProducts();
  shoppingCart.display();
    if (shoppingCart.showReceipt) {
      shoppingCart.generateReceipt();
      noLoop()
    }
}
}