import { pipeline } from 'stream/promises';
import { fetchFromS3 } from './s3.mock';
import { uploadToAzure } from './azure.mock';

export async function transferData(clientId: string) {
    const s3Stream = fetchFromS3(clientId);
    const azureStream = uploadToAzure(clientId);

    await pipeline(s3Stream, azureStream);
}
