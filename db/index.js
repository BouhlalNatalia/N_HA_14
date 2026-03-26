import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB успешно подключена через Mongoose');
    } catch (error) {
        console.error('Ошибка подключения к MongoDB', error.message);
        process.exit(1);
    }
}