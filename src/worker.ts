import { ClientJob } from './models/ClientJob';
import { authenticateClient } from './services/auth.service';
import { transferData } from './services/transfer.service';

export async function processClientJob(jobId: string) {
    const job = await ClientJob
        .findById(jobId)
        .populate<{ clientId: { _id: string; isActive: boolean } }>('clientId');

    // Hard guards – NO assumptions
    if (!job) return;
    if (!job.clientId) {
        job.status = 'FAILED';
        job.error = 'Client not found';
        await job.save();
        return;
    }

    if (!job.clientId.isActive) {
        job.status = 'FAILED';
        job.error = 'Client inactive';
        await job.save();
        return;
    }

    try {
        job.status = 'PROCESSING';
        job.attempts += 1;
        await job.save();

        const clientId = job.clientId._id.toString();

        await authenticateClient(clientId);
        await transferData(clientId);

        job.status = 'SUCCESS';
        await job.save();

    } catch (err: any) {
        job.status = job.attempts >= 3 ? 'FAILED' : 'RETRY';
        job.error = err.message;
        await job.save();
    }
}
