class Vehicle {
    constructor(type, make, model, year, mileage = 0) { //default values go at the end 
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage; // property of the object even tho it is a default 
    }
//finished with Task 1 
//methods: modify your code 
    // Method to update mileage
    drive(distance) { //distance is the parameter 
       this.mileage += distance; //+= adds the distance to the mileage property of the object
       console.log(`${this.type} drove ${distance} miles. Total mileage is now ${this.mileage} miles.`);
    }


    // Method to display vehicle details
    getDetails() {      
        return `${this.type} ${this.make} ${this.model} ${this.year} ${this.mileage}`;
    }
}

// Create vehicle objects
const car = new Vehicle('Car', 'Kia', 'Soul', 2020, 57000);
const motorcycle = new Vehicle('Motorcycle', 'Harley-Davidson', 'Street 750', 2019, 15000);
const truck = new Vehicle('Truck', 'Ford', 'F-150', 2021, 30000);

// Simulate trips
car.drive(120);
motorcycle.drive(200);
truck.drive(350);

// Display vehicle details
console.log(car.getDetails());
console.log(motorcycle.getDetails());
console.log(truck.getDetails());