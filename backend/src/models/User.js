import bcrypt from 'bcryptjs';
import { readJSONFile, writeJSONFile, initJSONFile } from '../utils/fileUtils.js';

const USERS_FILE = 'users.json';

/**
 * User Model
 */
export class User {
    /**
     * Initialize users file
     */
    static async init() {
        return await initJSONFile(USERS_FILE, []);
    }

    /**
     * Find user by email
     */
    static async findByEmail(email) {
        const users = await readJSONFile(USERS_FILE) || [];
        return users.find(user => user.email === email) || null;
    }

    /**
     * Find user by ID
     */
    static async findById(id) {
        const users = await readJSONFile(USERS_FILE) || [];
        return users.find(user => user.id === id) || null;
    }

    /**
     * Create new user
     */
    static async create(email, password) {
        const users = await readJSONFile(USERS_FILE) || [];

        const existing = await this.findByEmail(email);
        if (existing) {
            throw new Error('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: crypto.randomUUID(),
            email,
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        await writeJSONFile(USERS_FILE, users);

        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    /**
     * Verify password
     */
    static async verifyPassword(user, password) {
        return await bcrypt.compare(password, user.password);
    }
}
