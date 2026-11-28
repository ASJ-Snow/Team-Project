class Product {
  constructor(name, price, restrictions, image) {
    this.name = name;
    this.price = price;
    this.restrictions = restrictions;
    this.image = image;

    this.quantity = createSelect();
    for (let i = 1; i <= 5; i++) {
      this.quantity.option(i);
    }

    this.addButton = createButton("Add to Cart");
    this.addButton.mousePressed(() => this.addToCart());
  }

  
  addToCart() {
    let selectedQuantity = int(this.quantity.value());
    shoppingCart.addItem(this, selectedQuantity);

    print(shoppingCart.items);
  }

  
  isSuitable(userRestrictions) {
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
    fill(247, 247, 220);
    noStroke();
    rect(x, y, 180, 230);

    image(this.image, x + 25, y + 15, 130, 130);

    fill(0);
    textAlign(CENTER);
    text(this.name, x + 90, y + 165);
    text("$" + this.price.toFixed(2), x + 90, y + 180);

    this.quantity.position(x + 20, y + 195);
    this.addButton.position(x + 75, y + 195);
  }


  show() {
  this.quantity.show();
  this.addButton.show();
}

  
  hide() {
    this.quantity.hide();
    this.addButton.hide();
  }
}
