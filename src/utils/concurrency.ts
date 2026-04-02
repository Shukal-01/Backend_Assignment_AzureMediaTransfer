export async function runWithConcurrency<T>(
    items: T[],
    limit: number,
    handler: (item: T) => Promise<void>
) {
    let index = 0;

    async function worker() {
        while (index < items.length) {
            const current = items[index++];
            await handler(current);
        }
    }

    const workers = Array.from({ length: limit }, worker);
    await Promise.all(workers);
}
