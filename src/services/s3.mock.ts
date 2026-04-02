import { Readable } from 'stream';

export function fetchFromS3(clientId: string): Readable {
    let sent = false;

    return new Readable({
        read() {
            if (!sent) {
                this.push(`data-from-s3-for-client-${clientId}`);
                sent = true;
            } else {
                this.push(null);
            }
        }
    });
}
