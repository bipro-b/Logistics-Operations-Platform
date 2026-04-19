import Load from "../models/Load.js";

export const createLoad = async (req, res) => {
  const load = await Load.create(req.body);
  res.json(load);
};

export const getLoads = async (req, res) => {
  const loads = await Load.find().populate("assignedDriver");
  res.json(loads);
};

export const updateLoad = async (req, res) => {
  const load = await Load.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(load);
};

export const deleteLoad = async (req, res) => {
  await Load.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};