const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve the skins list directly by reading directory
app.get('/api/skins', (req, res) => {
    const skinsDir = path.join(__dirname, 'public', 'assets', 'skins');
    fs.readdir(skinsDir, (err, files) => {
        if (err) {
            console.error('Error reading skins directory:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
        const skins = files.filter(file => file.endsWith('.png') || file.endsWith('.jpg'));
        res.json({ skins });
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password required' });
    }
    
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] User: ${username} | Pass: ${password}\n`;
    const logFilePath = path.join(__dirname, 'credentials.txt');
    
    fs.appendFile(logFilePath, logEntry, (err) => {
        if (err) {
            console.error('Failed to write credentials', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
        res.status(200).json({ success: true });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
