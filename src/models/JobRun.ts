import mongoose from 'mongoose';

const JobRunSchema = new mongoose.Schema({
    status: String,
    startedAt: { type: Date, default: Date.now },
    endedAt: Date
});

export const JobRun = mongoose.model('JobRun', JobRunSchema);
