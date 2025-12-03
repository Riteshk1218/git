const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '3D Login and Sign Up Form')));

// MySQL Connection Pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Add your MySQL password if set
    database: 'login_form',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Create users table if not exists
async function initializeDatabase() {
    const connection = await pool.getConnection();
    try {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('Database initialized');
    } catch (error) {
        console.log('Error initializing database:', error);
    } finally {
        connection.release();
    }
}

initializeDatabase();

// Sign up route
app.post('/api/signup', async (req, res) => {
    const connection = await pool.getConnection();
    
    try {
        const { name, email, password } = req.body;
        
        // Validation
        if (!name || !email || !password) {
            return res.json({ success: false, message: 'All fields are required' });
        }
        
        if (name.length < 3) {
            return res.json({ success: false, message: 'Name must be at least 3 characters' });
        }
        
        if (password.length < 8) {
            return res.json({ success: false, message: 'Password must be at least 8 characters' });
        }
        
        // Check if user already exists
        const [existingUser] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        
        if (existingUser.length > 0) {
            return res.json({ success: false, message: 'Email already registered' });
        }
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Insert user into database
        await connection.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );
        
        res.json({ success: true, message: 'User registered successfully' });
    } catch (error) {
        console.error('Signup error:', error);
        res.json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Login route
app.post('/api/login', async (req, res) => {
    const connection = await pool.getConnection();
    
    try {
        const { email, password } = req.body;
        
        // Validation
        if (!email || !password) {
            return res.json({ success: false, message: 'Email and password required' });
        }
        
        // Find user
        const [users] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        
        if (users.length === 0) {
            return res.json({ success: false, message: 'User not found' });
        }
        
        const user = users[0];
        
        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'Invalid password' });
        }
        
        res.json({ 
            success: true, 
            message: 'Login successful',
            user: { 
                id: user.id,
                name: user.name, 
                email: user.email 
            } 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
