class User {
  constructor(username, restrictions) {
    this.username = username;
    this.restrictions = restrictions;
  }

  
  displayUsername(x,y) {
    textAlign(CENTER, CENTER);
    textSize(50);
    text(this.username, x, y);
  }
}
