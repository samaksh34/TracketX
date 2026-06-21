import { getDb, saveDb } from './db.js';
import bcrypt from 'bcryptjs';

export const User = {
    async findByEmail(email) {
        const db = await getDb();
        return db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    },

    async findById(id) {
        const db = await getDb();
        return db.users.find(u => u.id === id);
    },

    async create({ name, email, password }) {
        const db = await getDb();
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password: hashedPassword,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0ea5e9&color=fff`
        };

        db.users.push(newUser);
        saveDb(db);
        
        return newUser;
    }
};
