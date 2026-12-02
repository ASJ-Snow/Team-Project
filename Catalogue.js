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
        //shows the menu/buttons with the filtered products
        product.show();
      } else {
        //if not suitable hide menu and buttons for those products
        product.hide();
      }
    }
  }

  
  displayProducts() {
    let startingX = 350;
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

  
  sortProducts(sortBy) {
    if (sortBy === "A-Z") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].name > this.filteredProducts[j].name) {
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
    else if (sortBy === "Price: Low to High") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].price > this.filteredProducts[j].price) {
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
    else if (sortBy === "Price: High to Low") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].price < this.filteredProducts[j].price) {
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
  }
}
