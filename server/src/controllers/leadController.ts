import { Response } from 'express';
import Lead from '../models/Lead';
import { AuthRequest } from '../middleware/auth';
import { Parser } from 'json2csv';

// Get all leads with filtering, searching, sorting and pagination
export const getLeads = async (req: AuthRequest, res: Response) => {
  try {
    const { status, source, search, sort, page = 1, limit = 10 } = req.query;

    const query: any = {};

    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Role based access - sales users only see their own leads
    if (req.user?.role === 'sales') {
      query.createdBy = req.user.id;
    }

    const sortOrder = sort === 'oldest' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Lead.countDocuments(query);

    const leads = await Lead.find(query)
      .sort({ createdAt: sortOrder })
      .skip(skip)
      .limit(Number(limit))
      .populate('createdBy', 'name email');

    res.status(200).json({
      leads,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Get single lead
export const getLead = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(200).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Create lead
export const createLead = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.create({ ...req.body, createdBy: req.user?.id });
    res.status(201).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Update lead
export const updateLead = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(200).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Delete lead
export const deleteLead = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(200).json({ message: 'Lead deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Export leads as CSV
export const exportLeads = async (req: AuthRequest, res: Response) => {
  try {
    const leads = await Lead.find({}).populate('createdBy', 'name email');
    const fields = ['name', 'email', 'status', 'source', 'createdAt'];
   const parser = new Parser({ fields });
const csv = parser.parse(leads);
    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};