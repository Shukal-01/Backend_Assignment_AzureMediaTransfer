import dotenv from 'dotenv';
dotenv.config();

import { connectDB } from './db';
import { Client } from './models/Client';

async function seed() {
    await connectDB();

    await Client.deleteMany({});

    const clients = Array.from({ length: 1200 }).map((_, i) => ({
        name: `Client-${i + 1}`
    }));

    await Client.insertMany(clients);

    console.log('Seeded 1200 clients');
    process.exit(0);
}

seed();
