import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from '../config/db.js';
import postRoutes from '../routes/posts.js';
import errorHandler from '../middleware/errorHandler.js';
import seedFromJson from '../utils/seedFromJson.js';

dotenv.config();

// Connect to DB (cached)
connectDB().then(() => {
    seedFromJson();
});

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', postRoutes);

app.use(errorHandler);

export default app;
