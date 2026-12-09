"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 2. Create the Car class implementing Vehicle
class Car {
    make;
    model;
    year;
    // 3. Constructor initializes the properties
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // 4. Implement the start method
    start() {
        console.log("Car engine started");
    }
}
// 5. Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);
// 6. Call the start method
myCar.start();
//# sourceMappingURL=vehicle.js.map