import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import hintsRouter from './routes/hints.js';
import scheduleRevisionCron from './cron/revisions.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use(cors({
  origin: (origin, cb) => cb(null, true),
  credentials: true
}));

app.get('/', (_, res) => res.json({ ok: true, service: 'CodeCoach API' }));
app.use('/api/hints', hintsRouter);

await connectDB();

scheduleRevisionCron();

app.listen(PORT, () => console.log(`API listening on ${PORT}`));