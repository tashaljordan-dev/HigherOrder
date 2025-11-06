class Vehicle {
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    // Method to update mileage
    drive(distance) {
        if (distance > 0) {
            this.mileage += distance;
            console.log(`${this.type} drove ${distance} miles. Total mileage is now ${this.mileage} miles.`);
        } else {
            console.log('Distance must be a positive number.');
        }
    }

    // Method to display vehicle details
    getDetails() {
        return `Vehicle Type: ${this.type}
Make: ${this.make}
Model: ${this.model}
Year: ${this.year}
Mileage: ${this.mileage} miles`;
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