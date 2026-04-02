import { Writable } from 'stream';

export function uploadToAzure(clientId: string): Writable {
    return new Writable({
        write(chunk: any, _enc: any, cb: () => void) {
            setTimeout(() => {
                cb();
            }, 50);
        }
    });
}
