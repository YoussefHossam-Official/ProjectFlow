import Workflow from "../models/workflow.model.js";

export const createWorkflow = async (req, res) => {
  try {
    const workflow = await Workflow.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const approveWorkflow = async (req, res) => {
  try {
    const workflow = await Workflow.findByIdAndUpdate(
      req.params.id,
      { status: "approved", approvedBy: req.user.id },
      { new: true }
    );
    res.json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};