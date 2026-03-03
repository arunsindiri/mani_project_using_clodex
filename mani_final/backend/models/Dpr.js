const mongoose = require('mongoose');

const workSchema = new mongoose.Schema(
  {
    activity: { type: String, required: true },
    planned: { type: Number, default: 0 },
    actual: { type: Number, default: 0 },
    unit: { type: String, default: 'nos' },
    remarks: { type: String, default: '' }
  },
  { _id: false }
);

const manpowerSchema = new mongoose.Schema(
  {
    trade: { type: String, required: true },
    count: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const materialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    opening: { type: Number, default: 0 },
    received: { type: Number, default: 0 },
    consumed: { type: Number, default: 0 },
    closing: { type: Number, default: 0 }
  },
  { _id: false }
);

const dprSchema = new mongoose.Schema(
  {
    projectName: { type: String, required: true, trim: true },
    siteName: { type: String, required: true, trim: true },
    reportDate: { type: String, required: true },
    shift: { type: String, enum: ['day', 'night'], default: 'day' },
    supervisor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['submitted', 'approved', 'rejected'], default: 'submitted' },
    managerComment: { type: String, default: '' },
    work: { type: [workSchema], default: [] },
    manpower: { type: [manpowerSchema], default: [] },
    materials: { type: [materialSchema], default: [] }
  },
  { timestamps: true }
);

dprSchema.index({ siteName: 1, reportDate: 1 }, { unique: true });

module.exports = mongoose.model('Dpr', dprSchema);
