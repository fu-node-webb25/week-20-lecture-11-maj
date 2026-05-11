import express from 'express';
import dotenv from 'dotenv';
import { items } from './data/items.js';
import itemsRouter from './routes/items.route.js';

// Config
const app = express();
dotenv.config();
const PORT = process.env.PORT || 8081;

// Middlewares
app.use(express.json());

// Routes
app.use('/api/items', itemsRouter);

// Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);    
});
