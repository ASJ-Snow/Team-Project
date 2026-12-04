
class ShoppingCart {
  constructor() {
    this.items = [];
    this.removeButtons = [];

    this.genReceipt = createButton('Generate Receipt');
    this.genReceipt.style('font-family', 'Times New Roman');
    this.genReceipt.style('background-color', '#f3ffb8');
    this.genReceipt.position(170, 710);
    this.genReceipt.hide();
    this.showReceipt = false;
    this.genReceipt.mousePressed(() => {
      this.showReceipt = true;
    });

    this.checkoutButton = createButton('Checkout');
    this.checkoutButton.style('font-family', 'Times New Roman');
    this.checkoutButton.style('background-color', '#f3ffb8');
    this.checkoutButton.position(45, 530);
    this.checkoutButton.hide();
    this.checkoutButton.mousePressed(() => {
      this.printReceipt();
    });
  }


  display() {
    // prevents the shopping cart from appearing over the receipt
    if (this.showReceipt) {
      return;
    }

    // hides the buttons initially
    this.checkoutButton.hide();
    this.genReceipt.hide();

    // shopping cart background
    fill(247, 247, 220);
    rect(20, 20, 307, 730);

    let leftAlign = 40;
    push();
    fill('black');
    textAlign(LEFT, TOP);
    textSize(30);
    text('Shopping Cart', leftAlign, 30);
    textSize(14);

    // handles the formatting of displaying items in the cart
    // textAlign(RIGHT, TOP) is used to format the pricing so that its on the right of the shopping cart.
    if (this.items.length === 0) {
      text('There are no items in your cart!', leftAlign, 70);
    } else {
      this.genReceipt.show();
      let startPos = 70;
      let index = 0;

      for (let item of this.items) {
        textAlign(LEFT, TOP);
        text(`${item[0]} x ${item[2]}`, leftAlign, startPos);

        textAlign(RIGHT, TOP);
        text(`$${item[1].toFixed(2)} | $${(item[1] * item[2]).toFixed(2)}`, 280 - 20, startPos);

        // The remove button has the same index as the item in the shopping cart.
        this.removeButtons[index].position(280, startPos - 5);
        startPos += 20;
        index++;
      }

      textAlign(LEFT, TOP);
      text('------------------------------------------------------', leftAlign, startPos);
      startPos += 20;
      text('Total :', leftAlign, startPos);

      textAlign(RIGHT, TOP);
      text(`$${this.calculateTotal().toFixed(2)}`, 280 - 20, startPos);
    }

    pop();
  }


  addItem(product, quantity) {
    // checks if you have already added the product, so it adds just to quantity
    for (let item of this.items) {
      if (item[0] === product.name) {
        item[2] += int(quantity);
        return;
      }
    }

    this.items.push([product.name, product.price, quantity]);

    let productIndex = this.items.length - 1;

    this.removeButtons.push(createButton('X'));

    // the index of the X button is the same index as the product in this.items that the button is assigned to.
    // the button created is programmed to remove the product created alongside with the button.
    this.removeButtons[this.removeButtons.length - 1].mousePressed(() => {
      this.removeItem(this.items[productIndex][0]);
    });
  }


  removeItem(product) {
    let updatedItems = [];
    let newButtons = [];

    // since the indexes of the products in the this.items list eventually change, we rebuilt all the X buttons so they correspond with the correct product

    for (let button of this.removeButtons) {
      button.remove();
    }

    this.removeButtons = [];
    for (let item of this.items) {
      if (item[0] !== product) {
        updatedItems.push(item);

        newButtons.push(createButton('X'));

        let productIndex = updatedItems.length - 1;
        
        newButtons[newButtons.length - 1].mousePressed(() => {
          this.removeItem(this.items[productIndex][0]);
        });
      }
    }

    this.items = updatedItems;
    this.removeButtons = newButtons;
  }


  calculateTotal() {
    let total = 0;

    for (let item of this.items) {
      let price = item[1];
      let quantity = item[2];
      total += price * quantity;
    }

    return round(total, 2);
  }


  generateReceipt() {
    for (let button of this.removeButtons) {
      button.hide();
    }

    this.genReceipt.hide();
    this.checkoutButton.show();

    // r is a seperate canvas defined globally in setup, every command that follows with "r." is drawing to that specific canvas.
    // This allows functionality to save a specific part of the screen to the computer, eg. the receipt.
    r.clear();
    r.background("white");

    r.textFont("Times New Roman");
    r.textSize(30);
    r.textAlign(LEFT, CENTER);
    r.fill('black');
    r.text('Worry Free Pantry', 20, 20);

    r.textSize(20);
    let username = user.username;
    r.text(username, 20, 60);

    let leftAlign = 20;
    r.push();
    r.fill('black');
    r.textAlign(LEFT, TOP);
    r.textSize(16);
    r.text('Products', leftAlign, 90);
    r.textSize(14);

    // handles the formatting of displaying items in the receipt, same as cart
    let startPos = 110;

    for (let item of this.items) {
      r.textAlign(LEFT, TOP);
      r.text(`${item[0]} x ${item[2]}`, leftAlign, startPos);

      r.textAlign(RIGHT, TOP);
      r.text(`$${item[1].toFixed(2)} | $${(item[1] * item[2]).toFixed(2)}`, 280 - 20, startPos);

      startPos += 20;
    }

    r.textAlign(LEFT, TOP);
    r.text('------------------------------------------------------', leftAlign, startPos);

    startPos += 20;
    r.text('Total :', leftAlign, startPos);

    r.textAlign(RIGHT, TOP);
    r.text(`$${this.calculateTotal().toFixed(2)}`, 280 - 20, startPos);

    r.pop();

    image(r, 20, 20);
  }


  printReceipt() {
    chaching.play();
    save(r, 'receipt.png'); // save the receipt canvas to the computer

    // Wipe the shopping cart
    this.items = [];

    for (let button of this.removeButtons) {
      button.remove();
    }

    this.removeButtons = [];
    this.showReceipt = false;

    this.checkoutButton.hide();

    loop();
  }
}
