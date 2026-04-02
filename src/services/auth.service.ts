export async function authenticateClient(clientId: string) {
    // simulate network delay
    await new Promise(r => setTimeout(r, 100));

    return {
        awsToken: `aws-token-${clientId}`,
        azureToken: `azure-token-${clientId}`,
        expiresAt: Date.now() + 30 * 60 * 1000
    };
}
