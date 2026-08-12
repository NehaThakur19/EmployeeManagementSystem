class Employee {
    constructor(id, name, email, phone, dob, address) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.dob = dob;
        this.address = address;
    }
}

const employeeObject1 = new Employee(1, "John Doe", "john@123.com", "1234567890", "1990-01-01", "Kathmandu");
const employeeObject2 = new Employee(2, "Neha Thakur", "neha@123.com", "0987654321", "1992-05-15", "Pokhara");
const employeeObject3 = new Employee(3, "Ramesh Shrestha", "ramesh@123.com", "1111111111", "1985-08-20", "Lalitpur");
const employeeObject4 = new Employee(4, "Sima Thakur", "sima@123.com", "2222222222", "1995-12-10", "Bhaktapur");
const employeeObject5 = new Employee(5, "Aada Thakur", "aada@123.com", "3333333333", "1998-07-25", "Kathmandu");

export const employees = [
    employeeObject1,
    employeeObject2,
    employeeObject3,
    employeeObject4,
    employeeObject5
]