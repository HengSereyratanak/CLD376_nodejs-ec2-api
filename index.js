const express = require('express');
const app = express();

app.use(express.json());

// Registration API
app.post('/register', (req, res) => {
    res.json({
        message: 'User registered successfully'
    });
});

// Login API
app.post('/login', (req, res) => {
    res.json({
        message: 'Login successful'
    });
});

// Search API
app.get('/search', (req, res) => {
    res.json({
        message: 'Search successful'
    });
});

// Update Profile API
app.put('/update-profile', (req, res) => {
    res.json({
        message: 'Profile updated successfully'
    });
});

// Delete User API
app.delete('/delete-user', (req, res) => {
    res.json({
        message: 'User deleted successfully'
    });
});

const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});