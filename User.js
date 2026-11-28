class User {
  constructor(username, restrictions) {
    this.username = username;
    this.restrictions = restrictions;
  }

  /*
  updateRestrictions(newRestrictions) {
    // Assumes the parameter is a list containing new restrictions, or removing an existing restriction.

    let currentRestrictions = this.restrictions;
    // Merge the two lists
    currentRestrictions.push(...newRestrictions);

    // if a restriction was in the newRestrictions list that is already in the restrictions list, it would mean that theres a duplicate in the restrictions list when merged, which means the user wants to remove that restriction.

    // For every restriction
    let index = 0;
    for (let restriction of currentRestrictions) {
      // Check with all other restrictions that still exist (not to be deleted)
      if (restriction === "DELETETHIS") {
        continue;
      }

      for (let otherRestriction of currentRestrictions) {
        // If the other restriction isnt in the same slot as the original and if the restriction isnt set to be deleted

        if (
          currentRestrictions.indexOf(otherRestriction) !== index &&
          otherRestriction !== "DELETETHIS"
        ) {
          // If the two restrictions are the same, delete them
          if (restriction === otherRestriction) {
            let indexOther = currentRestrictions.indexOf(otherRestriction);
            currentRestrictions[index] = "DELETETHIS";
            currentRestrictions[indexOther] = "DELETETHIS";
          }
        }
      }
      index++;
    }

    // Now delete the items in the list that are marked to be deleted
    currentRestrictions = currentRestrictions.filter(
      (currentRestrictions) => currentRestrictions !== "DELETETHIS"
    );
    this.restrictions = currentRestrictions;
  }
*/ // This method is likely not needed and might be deleted
  
  displayUsername(x,y) {
    textAlign(CENTER, CENTER);
    textSize(50);
    text(this.username, x, y);
  }
}
