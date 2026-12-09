
// 1. Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;

    start(): void;
}


// 2. Create the Car class implementing Vehicle
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    // 3. Constructor initializes the properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // 4. Implement the start method
    start(): void {
        console.log("Car engine started");
    }
}


// 5. Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);


// 6. Call the start method
myCar.start();
