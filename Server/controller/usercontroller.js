const Configuration = require("../module/usermodule.js");

const usercreate = async (req, res) => {
  try {
    const { configurationId, grid, remark } = req.body;
    if (!configurationId || !Array.isArray(grid)) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const existing = await Configuration.findOne({ configurationId });
    if (existing) {
      return res.status(400).json({ message: "Configuration already exists" });
    }

    const newConfig = await Configuration.create({
      configurationId,
      grid,
      remark: remark || "",
    });

    res.status(201).json(newConfig);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const displaywithId = async (req, res) => {
  try {
    const id = req.params.id;
    const config = await Configuration.findOne({ configurationId: id }).lean();
    if (!config)
      return res.status(404).json({ message: "configuration not found" });
    return res.json(config.grid);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

const updatedata = async (req, res) => {
  try {
    const id = req.params.id;
    const { remark } = req.body;
    if (typeof remark !== "string")
      return res.status(400).json({ message: "invalid remark" });

    const updated = await Configuration.findOneAndUpdate(
      { configurationId: id },
      { $set: { remark } },
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "configuration not found" });
    return res.json({ message: "success" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Configuration.findOneAndDelete({
      configurationId: id,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Configuration not found" });
    }
    res.json({ message: "deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  usercreate,
  deleteUser,
  displaywithId,
  updatedata,
};
