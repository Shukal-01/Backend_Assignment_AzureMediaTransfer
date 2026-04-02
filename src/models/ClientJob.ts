import mongoose from 'mongoose';

const ClientJobSchema = new mongoose.Schema({
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
    jobRunId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobRun' },
    status: String,
    attempts: { type: Number, default: 0 },
    error: String
}, { timestamps: true });

export const ClientJob = mongoose.model('ClientJob', ClientJobSchema);
