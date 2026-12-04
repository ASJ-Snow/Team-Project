class Product {
  constructor(name, price, restrictions, image) {
    this.name = name; //product name
    this.price = price; //products price
    this.restrictions = restrictions; //dietary restrictions associated with the product
    this.image = image;

    //creates a dropdown menu allowing the users choose from a quantity of 1 - 5
    this.quantity = createSelect();
    this.quantity.style('font-family', 'Times New Roman');
    this.quantity.style('background-color', '#f3ffb8');
    for (let i = 1; i <= 5; i++) {
      this.quantity.option(i);
    }

    //creates the Add to Cart button for the product
    this.addButton = createButton("Add to Cart");
    this.addButton.style('font-family', 'Times New Roman');
    this.addButton.style('background-color', '#f3ffb8');
    //connects the button to addtoCart method
    this.addButton.mousePressed(() => this.addToCart());
  }

  
  addToCart() {
    //gets the quantity selected by the user and convert it to an integer
    let selectedQuantity = int(this.quantity.value());
    
    //adds the selected product and quantity to the shopping cart
    shoppingCart.addItem(this, selectedQuantity);
  }

  
  isSuitable(userRestrictions) {
    //checks if the product conflicts with any of the user's restrictions
    for (let restriction of userRestrictions) {
      for (let i = 0; i < this.restrictions.length; i++) {
        if (this.restrictions[i] === restriction) {
          return false;
        }
      }
    }
    return true;
  }

  
  display(x, y) {
    //product panel background
    fill(247, 247, 220);
    noStroke();
    rect(x, y, 180, 230);

    //displays the product image
    image(this.image, x + 25, y + 15, 130, 130);

    // displays products name and price
    fill(0);
    textAlign(CENTER);
    textFont("Times New Roman")
    text(this.name, x + 90, y + 165);
    text("$" + this.price.toFixed(2), x + 90, y + 180);

    //positions the quantity dropdown and Add to Cart button
    this.quantity.position(x + 20, y + 195);
    this.addButton.position(x + 75, y + 195);
  }

  
  show() {
    //shows the dropdown and button
    this.quantity.show();
    this.addButton.show();
  }

  
  hide() {
    //hides the dropdown and button
    this.quantity.hide();
    this.addButton.hide();
  }
}
