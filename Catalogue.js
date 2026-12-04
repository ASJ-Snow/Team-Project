class Catalogue {
  constructor(products) {
    this.products = products; //all available products
    this.filteredProducts = []; //products that meet the user's filters
  }

  
  filterProducts(restrictions, maxPrice) {
    //clears the list each time so it doesn't keep displaying the same products over and over again
    this.filteredProducts = [];

    //checks every product against the user's dietary restrictions and budget
    for (let product of this.products) {
      if (product.isSuitable(restrictions) && product.price <= maxPrice) {
        //if it is suitable, it pushes the product to the filtered list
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
    //sets the starting position for displaying products
    let startingX = 350;
    let x = startingX;
    let y = 20;

    //displays each product in the filtered list
    for (let i = 0; i < this.filteredProducts.length; i++) {
      this.filteredProducts[i].display(x, y);
      x += 200; //moves the position of the next product

      //moves to the next row if there isn't enough horizontal space anymore
      if (x + 180 > width) {
        x = startingX;
        y += 250;
      }
    }
  }

  
  sortProducts(sortBy) {
    //sorts products alphabetically by their names
    if (sortBy === "A-Z") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].name > this.filteredProducts[j].name) {
            //swaps the products if they are in the wrong order
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
    //sorts products from lowest price to highest
    else if (sortBy === "Price: Low to High") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].price > this.filteredProducts[j].price) {
            //swaps products when the first one costs more
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
    //sorts the products from the highest to lowest price
    else if (sortBy === "Price: High to Low") {
      for (let i = 0; i < this.filteredProducts.length; i++) {
        for (let j = i + 1; j < this.filteredProducts.length; j++) {
          if (this.filteredProducts[i].price < this.filteredProducts[j].price) {
            //swaps products when the first product costs less
            let switchProduct = this.filteredProducts[i];
            this.filteredProducts[i] = this.filteredProducts[j];
            this.filteredProducts[j] = switchProduct;
          }
        }
      }
    }
  }
}
