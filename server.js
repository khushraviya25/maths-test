const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Initialize SQLite database
const dbPath = path.join(__dirname, 'quiz_database.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        time INTEGER NOT NULL,
        date TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log('✅ Database initialized successfully!');
console.log(`📁 Database location: ${dbPath}`);

// API Routes

// Get all results
app.get('/api/results', (req, res) => {
    try {
        const results = db.prepare(`
            SELECT id, name, score, total, time, date, created_at 
            FROM results 
            ORDER BY score DESC, time ASC, created_at DESC
        `).all();
        
        console.log(`📊 Retrieved ${results.length} results`);
        res.json(results);
    } catch (error) {
        console.error('Error fetching results:', error);
        res.status(500).json({ error: 'Failed to fetch results' });
    }
});

// Save a new result
app.post('/api/results', (req, res) => {
    try {
        const { name, score, total, time, date } = req.body;
        
        if (!name || score === undefined || !total || !time || !date) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const stmt = db.prepare(`
            INSERT INTO results (name, score, total, time, date) 
            VALUES (?, ?, ?, ?, ?)
        `);
        
        const result = stmt.run(name, score, total, time, date);
        
        console.log(`✅ New result saved: ${name} - ${score}/${total}`);
        res.json({ 
            success: true, 
            id: result.lastInsertRowid,
            message: 'Result saved successfully!'
        });
    } catch (error) {
        console.error('Error saving result:', error);
        res.status(500).json({ error: 'Failed to save result' });
    }
});

// Get single result by ID
app.get('/api/results/:id', (req, res) => {
    try {
        const result = db.prepare('SELECT * FROM results WHERE id = ?').get(req.params.id);
        if (result) {
            res.json(result);
        } else {
            res.status(404).json({ error: 'Result not found' });
        }
    } catch (error) {
        console.error('Error fetching result:', error);
        res.status(500).json({ error: 'Failed to fetch result' });
    }
});

// Delete a result
app.delete('/api/results/:id', (req, res) => {
    try {
        const stmt = db.prepare('DELETE FROM results WHERE id = ?');
        const result = stmt.run(req.params.id);
        
        if (result.changes > 0) {
            console.log(`🗑️ Deleted result ID: ${req.params.id}`);
            res.json({ success: true, message: 'Result deleted' });
        } else {
            res.status(404).json({ error: 'Result not found' });
        }
    } catch (error) {
        console.error('Error deleting result:', error);
        res.status(500).json({ error: 'Failed to delete result' });
    }
});

// Clear all results
app.delete('/api/results', (req, res) => {
    try {
        db.prepare('DELETE FROM results').run();
        console.log('🗑️ Cleared all results');
        res.json({ success: true, message: 'All results cleared' });
    } catch (error) {
        console.error('Error clearing results:', error);
        res.status(500).json({ error: 'Failed to clear results' });
    }
});

// Get statistics
app.get('/api/stats', (req, res) => {
    try {
        const stats = db.prepare(`
            SELECT 
                COUNT(*) as total_students,
                AVG(score) as avg_score,
                MAX(score) as highest_score,
                MIN(score) as lowest_score
            FROM results
        `).get();
        
        res.json(stats);
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        database: 'connected'
    });
});

// Catch-all route for SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════════╗');
    console.log('║           📐 MATHS QUIZ SERVER STARTED!                  ║');
    console.log('╠═══════════════════════════════════════════════════════════╣');
    console.log(`║  🌐 Server running at: http://localhost:${PORT}             ║`);
    console.log(`║  📁 Serving files from: ./public                          ║`);
    console.log(`║  💾 Database: quiz_database.db                           ║`);
    console.log('║                                                           ║');
    console.log('║  API Endpoints:                                           ║');
    console.log('║  • GET  /api/results    - Get all results                 ║');
    console.log('║  • POST /api/results    - Save new result                 ║');
    console.log('║  • GET  /api/stats      - Get statistics                 ║');
    console.log('║  • GET  /api/health     - Health check                   ║');
    console.log('╚═══════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('📝 Teacher Password: reshma1234');
    console.log('');
});