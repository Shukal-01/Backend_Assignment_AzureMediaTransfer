import cron from 'node-cron';
import { Client } from './models/Client';
import { JobRun } from './models/JobRun';
import { ClientJob } from './models/ClientJob';
import { processClientJob } from './worker';
import { runWithConcurrency } from './utils/concurrency';

export function startScheduler() {
    cron.schedule('*/30 * * * *', async () => {
        console.log('Starting scheduled job');

        const jobRun = await JobRun.create({ status: 'RUNNING' });

        const clients = await Client.find({ isActive: true });

        const jobs = await Promise.all(
            clients.map(client =>
                ClientJob.create({
                    clientId: client._id,
                    jobRunId: jobRun._id,
                    status: 'PENDING'
                })
            )
        );

        await runWithConcurrency(jobs, 25, async (job) => {
            await processClientJob(job._id.toString());
        });

        jobRun.status = 'COMPLETED';
        jobRun.endedAt = new Date();
        await jobRun.save();

        console.log('Job completed');
    });
}
