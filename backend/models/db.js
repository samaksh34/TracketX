import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_DIR = path.join(__dirname, '../data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Ensure the data directory exists
if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initial default data seed
const seedData = async () => {
    const hashedPassword = await bcrypt.hash('password', 10);
    return {
        users: [
            {
                id: '1',
                name: 'John Doe',
                email: 'john.doe@example.com',
                password: hashedPassword,
                avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0ea5e9&color=fff'
            }
        ],
        expenses: [
            {
                id: '1',
                userId: '1',
                title: 'Grocery Shopping',
                amount: 125.50,
                category: 'Food',
                date: '2025-11-28',
                description: 'Weekly grocery shopping at Walmart',
                paymentMethod: 'Credit Card'
            },
            {
                id: '2',
                userId: '1',
                title: 'Electric Bill',
                amount: 89.99,
                category: 'Utilities',
                date: '2025-11-27',
                description: 'Monthly electricity bill',
                paymentMethod: 'Bank Transfer'
            },
            {
                id: '3',
                userId: '1',
                title: 'Netflix Subscription',
                amount: 15.99,
                category: 'Entertainment',
                date: '2025-11-25',
                description: 'Monthly Netflix subscription',
                paymentMethod: 'Credit Card'
            },
            {
                id: '4',
                userId: '1',
                title: 'Gas Station',
                amount: 45.00,
                category: 'Transportation',
                date: '2025-11-24',
                description: 'Fuel for car',
                paymentMethod: 'Debit Card'
            },
            {
                id: '5',
                userId: '1',
                title: 'Restaurant Dinner',
                amount: 67.80,
                category: 'Food',
                date: '2025-11-23',
                description: 'Dinner at Italian restaurant',
                paymentMethod: 'Credit Card'
            },
            {
                id: '6',
                userId: '1',
                title: 'Gym Membership',
                amount: 50.00,
                category: 'Health',
                date: '2025-11-20',
                description: 'Monthly gym membership',
                paymentMethod: 'Bank Transfer'
            },
            {
                id: '7',
                userId: '1',
                title: 'Coffee Shop',
                amount: 12.50,
                category: 'Food',
                date: '2025-11-19',
                description: 'Morning coffee and pastry',
                paymentMethod: 'Cash'
            },
            {
                id: '8',
                userId: '1',
                title: 'Internet Bill',
                amount: 59.99,
                category: 'Utilities',
                date: '2025-11-18',
                description: 'Monthly internet service',
                paymentMethod: 'Bank Transfer'
            }
        ]
    };
};

export const getDb = async () => {
    if (!fs.existsSync(DB_FILE)) {
        const initialData = await seedData();
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
        return initialData;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
};

export const saveDb = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
};
