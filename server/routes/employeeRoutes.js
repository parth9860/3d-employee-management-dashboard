import express from 'express';
const router = express.Router();

let employees = [
    { id: 1, name: 'Sarah Connor', role: 'Security Chief', email: 'sarah@skynet.com', location: 'Los Angeles', status: 'Active' },
    { id: 2, name: 'John Doe', role: 'Software Engineer', email: 'john@example.com', location: 'New York', status: 'On Leave' },
    { id: 3, name: 'Alice Smith', role: 'Product Manager', email: 'alice@example.com', location: 'London', status: 'Active' },
    { id: 4, name: 'Bob Johnson', role: 'Designer', email: 'bob@example.com', location: 'Remote', status: 'Inactive' },
    { id: 5, name: 'Mike Brown', role: 'DevOps Engineer', email: 'mike@example.com', location: 'Austin', status: 'Active' },
];

// Get all employees
router.get('/', (req, res) => {
    res.json(employees);
});

// Add new employee
router.post('/', (req, res) => {
    const newEmployee = {
        id: employees.length + 1,
        ...req.body,
        status: 'Active' // Default status
    };
    employees.push(newEmployee);
    res.status(201).json(newEmployee);
});

export default router;
