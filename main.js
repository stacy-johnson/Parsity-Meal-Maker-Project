// Meal Maker Project

let menu = {
    courses: {
        appetizers: [],
        mains: [],
        desserts: []
    },
    addDishToCourse: function (courseName, dishName, dishPrice) {
        let dish = { name: dishName, price: dishPrice };
        for (const key in this.courses) {
            if (courseName === key) {
                this.courses[key].push(dish);
            }
        }
    },
    getRandomDishFromCourse: function (courseName) {
        let dishes = this.courses[courseName];
        let dishIndex = Math.floor(Math.random() * dishes.length);
        return dishes[dishIndex];
    },
    generateRandomMeal: function () {
        let appetizer = this.getRandomDishFromCourse('appetizers');
        let main = this.getRandomDishFromCourse('mains');
        let dessert = this.getRandomDishFromCourse('desserts');
        let totalPrice = appetizer.price + main.price + dessert.price;
        let meal = `Your appetizer is ${appetizer.name}, your main dish is ${main.name} and your dessert is ${dessert.name} for a total of $${totalPrice}`;
        return meal;
    }

};


menu.addDishToCourse('appetizers', 'fries', 4);
menu.addDishToCourse('appetizers', 'tomatoe soup', 4);
menu.addDishToCourse('appetizers', 'hummus', 4);
menu.addDishToCourse('mains', 'pasta', 15);
menu.addDishToCourse('mains', 'veggie bowl', 15);
menu.addDishToCourse('mains', 'lentil stew', 15);
menu.addDishToCourse('desserts', 'creme brulee', 5);
menu.addDishToCourse('desserts', 'ice cream', 5);
menu.addDishToCourse('desserts', 'pie', 5); ''

console.log(menu.generateRandomMeal());
