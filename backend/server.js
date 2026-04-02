require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Student Information Service';

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL Connection
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'students_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: APP_NAME });
});

// Personal Info Endpoint - Returns student information
app.get('/about', (req, res) => {
  res.status(200).json({
    studentName: 'Nguyễn Thảo',
    studentId: '20112004',
    class: 'Class 20112004',
    message: 'Welcome to ' + APP_NAME,
    timestamp: new Date().toISOString()
  });
});

// Get All Students
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Get Single Student
app.get('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Create New Student (POST)
app.post('/api/students', async (req, res) => {
  try {
    const { name, email, major } = req.body;
    
    if (!name || !email || !major) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      'INSERT INTO students (name, email, major, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
      [name, email, major]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Update Student (PUT)
app.put('/api/students/:id', async (req, res) => {
  try {
    const { name, email, major } = req.body;
    
    if (!name || !email || !major) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      'UPDATE students SET name = $1, email = $2, major = $3 WHERE id = $4 RETURNING *',
      [name, email, major, req.params.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Delete Student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM students WHERE id = $1 RETURNING *', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student deleted', student: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`${APP_NAME} is running on port ${PORT}`);
});

// Graceful Shutdown
process.on('SIGTERM', () => {
  pool.end();
  process.exit(0);
});
