class Catalogue {
  constructor(products) {
    this.products = products;
    this.filteredProducts = [];
  }

  
  filterProducts(restrictions, maxPrice) {
    for (let product of this.products) {
      if (product.isSuitable(restrictions) && product.price <= maxPrice) {
        this.filteredProducts.push(product);
      }
    }
  }

  
  displayProducts() {
    let x = 20;
    let y = 20;

    for (let i = 0; i < this.filteredProducts.length; i++) {
      this.filteredProducts[i].display(x, y);
      x += 200;

      if (x + 180 > width) {
        x = 20;
        y += 250;
      }
    }
  }
}
