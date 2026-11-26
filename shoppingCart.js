class ShoppingCart {
  constructor() {
    this.items = [];
  }

  
  addItem(product, quantity) {
    for (let item of this.items) {
      if (item[0] === product.name) {
        item[2] += int(quantity);
        return;
      }
    }
    this.items.push([product.name, product.price, quantity]);
  }
}
