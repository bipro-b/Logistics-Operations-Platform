import Driver from "../models/Driver.js";

export const createDriver = async (req, res) => {
  const driver = await Driver.create(req.body);
  res.json(driver);
};

export const getDrivers = async (req, res) => {
  const drivers = await Driver.find();
  res.json(drivers);
};

export const updateDriver = async (req, res) => {
  const driver = await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(driver);
};

export const deleteDriver = async (req, res) => {
  await Driver.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};