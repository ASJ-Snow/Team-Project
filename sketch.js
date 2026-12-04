"use strict";

let product = []; //stores all products
let userRestrictions = []; //stores the user's selected dietary restrictions
let catalogue;
let shoppingCart;
let user;

let restFolder;
let loggedIn = false; //tracks if the user has logged in or not
let nameInput;
let loginButton;
let checkBoxes = [];
let myFont;
let r;
let chaching;

const gui = new lil.GUI();

const params = {
  budget: 15,
  vegan: false,
  vegetarian: false,
  glutenFree: false,
  lactoseIntolerant: false,
  peanutAllergy: false,
  sortBy: "A-Z",
};


async function setup() {
  createCanvas(1150, 800);

  myFont = await loadFont("fonts/Mollybeats-Regular.ttf");
  r = createGraphics(300, 500);
  chaching = await loadSound("chaching.wav");

  await loadImages();

  let priceFolder = gui.addFolder("Budget Slider");
  priceFolder.add(params, "budget", 1, 20, 0.1).name("Set Price Range");

  let sortFolder = gui.addFolder("Sort Products");
  sortFolder.add(params, "sortBy", ["A-Z", "Price: Low to High", "Price: High to Low"]).name("Sort By");

  restFolder = gui.addFolder("Dietary Restrictions");
  restFolder.add(params, "vegan").name("Vegan");
  restFolder.add(params, "vegetarian").name("Vegetarian");
  restFolder.add(params, "glutenFree").name("Gluten-Free");
  restFolder.add(params, "lactoseIntolerant").name("Lactose Intolerant");
  restFolder.add(params, "peanutAllergy").name("Peanut Allergy");

  gui.hide();

  catalogue = new Catalogue(product);
  shoppingCart = new ShoppingCart();

  //initially hides all the product quantity dropdowns and buttons
  for (let p of product) {
    p.hide();
  }

  //LOGIN SCREEN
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
  loginButton.style("background-color", "#f3ffb8");
  loginButton.style("font-family", "Times New Roman");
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

  // Hide login checkboxes
  for (let i = 0; i < checkBoxes.length; i++) {
    checkBoxes[i].hide();
  }

  // Create user
  user = new User(nameInput.value(), userRestrictions);

  // Update GUI checkboxes to match login selections
  for (let i = 0; i < restFolder.controllers.length; i++) {
    restFolder.controllers[i].updateDisplay();
  }

  nameInput.hide();
  loginButton.hide();

  //switch to main application once logged in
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

    textFont(myFont);
    fill(247, 247, 220);
    rect(350, 140, 420, 350);

    // Store name
    fill(0);
    textSize(60);
    textAlign(CENTER);
    text("Worry Free Pantry", width / 2, 85);

    // Login section
    fill(0);
    textSize(30);
    textAlign(LEFT, BASELINE);
    text("Login", 400, 180);

    textSize(15);
    text("Enter Username:", 400, 210);
    text("Select Dietary Restrictions:", 400, 260);

  } else {
    updateRestrictions();

    catalogue.filterProducts(userRestrictions, params.budget);
    catalogue.sortProducts(params.sortBy);
    catalogue.displayProducts();

    shoppingCart.display();

    if (shoppingCart.showReceipt) {
      shoppingCart.generateReceipt();
      noLoop();
    }
  }
}