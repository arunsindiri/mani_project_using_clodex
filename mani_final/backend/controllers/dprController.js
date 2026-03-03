const Dpr = require('../models/Dpr');

function computeMaterials(materials = []) {
  return materials.map((m) => {
    const opening = Number(m.opening || 0);
    const received = Number(m.received || 0);
    const consumed = Number(m.consumed || 0);
    return {
      name: m.name,
      opening,
      received,
      consumed,
      closing: opening + received - consumed
    };
  });
}

exports.submitDpr = async (req, res) => {
  try {
    const { projectName, siteName, reportDate, shift, work, manpower, materials } = req.body;
    if (!projectName || !siteName || !reportDate) {
      return res.status(400).json({ message: 'projectName, siteName, reportDate are required' });
    }

    const record = await Dpr.create({
      projectName,
      siteName,
      reportDate,
      shift: shift || 'day',
      supervisor: req.user.id,
      work: Array.isArray(work) ? work : [],
      manpower: Array.isArray(manpower) ? manpower : [],
      materials: computeMaterials(Array.isArray(materials) ? materials : [])
    });

    return res.status(201).json({ message: 'DPR submitted', dpr: record });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'DPR already exists for site and date' });
    }
    return res.status(500).json({ message: 'Submit failed', error: err.message });
  }
};

exports.listDpr = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === 'supervisor') {
      filter.supervisor = req.user.id;
    }

    if (req.query.status) filter.status = req.query.status;
    if (req.query.siteName) filter.siteName = req.query.siteName;
    if (req.query.startDate || req.query.endDate) {
      filter.reportDate = {};
      if (req.query.startDate) filter.reportDate.$gte = req.query.startDate;
      if (req.query.endDate) filter.reportDate.$lte = req.query.endDate;
    }

    const rows = await Dpr.find(filter).populate('supervisor', 'name email').sort({ reportDate: -1, createdAt: -1 });
    return res.status(200).json({ data: rows });
  } catch (err) {
    return res.status(500).json({ message: 'Fetch failed', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status, managerComment } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'status must be approved or rejected' });
    }

    const row = await Dpr.findByIdAndUpdate(
      req.params.id,
      { status, managerComment: managerComment || '' },
      { new: true }
    );

    if (!row) return res.status(404).json({ message: 'DPR not found' });
    return res.status(200).json({ message: 'Status updated', dpr: row });
  } catch (err) {
    return res.status(500).json({ message: 'Update failed', error: err.message });
  }
};

exports.summary = async (_req, res) => {
  try {
    const [total, submitted, approved, rejected] = await Promise.all([
      Dpr.countDocuments(),
      Dpr.countDocuments({ status: 'submitted' }),
      Dpr.countDocuments({ status: 'approved' }),
      Dpr.countDocuments({ status: 'rejected' })
    ]);

    return res.status(200).json({ total, submitted, approved, rejected });
  } catch (err) {
    return res.status(500).json({ message: 'Summary failed', error: err.message });
  }
};
