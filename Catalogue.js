class Catalogue {
  constructor(products) {
    this.products = products;
    this.filteredProducts = [];
  }

  
  filterProducts(restrictions, maxPrice) {
    //clears the list each time so it doesn't keep displaying the same products over and over again
    this.filteredProducts = [];

    for (let product of this.products) {
      if (product.isSuitable(restrictions) && product.price <= maxPrice) {
        this.filteredProducts.push(product);
        //shows the menu/buttons with the filtereed products
        product.show();
      } else {
        //if not suitable hide menu and buttons for those products
        product.hide();
      }
    }
  }

  
  displayProducts() {
    let startingX = 350
    let x = startingX;
    let y = 20;

    for (let i = 0; i < this.filteredProducts.length; i++) {
      this.filteredProducts[i].display(x, y);
      x += 200;

      if (x + 180 > width) {
        x = startingX;
        y += 250;
      }
    }
  }
}
