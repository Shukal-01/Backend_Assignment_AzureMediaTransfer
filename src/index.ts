import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db';
import { startScheduler } from './scheduler';
import { Client } from './models/Client';
import { JobRun } from './models/JobRun';
import { ClientJob } from './models/ClientJob';

dotenv.config();
const app = express();
app.use(express.json());

connectDB();

app.get('/health', (_req, res) => {
    res.json({ status: 'OK' });
});

app.get('/clients', async (_req, res) => {
    res.json(await Client.find());
});

app.post('/jobs/run', async (_req, res) => {
    const job = await JobRun.create({ status: 'RUNNING' });
    res.json({ jobRunId: job._id });
});

app.get('/jobs', async (_req, res) => {
    res.json(await JobRun.find().sort({ startedAt: -1 }));
});

app.get('/jobs/:jobRunId/clients', async (req, res) => {
    res.json(await ClientJob.find({ jobRunId: req.params.jobRunId }));
});

startScheduler();

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
