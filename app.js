import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/index.js';

import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Роуты
app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);

// Тестовый маршрут
app.get('/', (req, res) => {
    res.send('Server is running 🚀');
});

// Запуск сервера
app.listen(PORT, async () => {
    try {
        await connectDB();
        console.log(`Server running on http://localhost:${PORT}`);
    } catch (error) {
        console.error('Server startup error:', error);
    }
});