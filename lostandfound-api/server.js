import express from 'express';

// Config
const app = express();
const PORT = 8081;

// Middlewares
app.use(express.json());

// Routes

// Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
    
});