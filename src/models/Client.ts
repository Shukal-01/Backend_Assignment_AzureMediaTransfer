import mongoose from 'mongoose';

const ClientSchema = new mongoose.Schema({
    name: String,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const Client = mongoose.model('Client', ClientSchema);
