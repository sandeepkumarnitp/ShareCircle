const Resource = require("../models/Resource");

exports.createResource = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    console.log(req.body);
    const resource = await Resource.create({
      title,
      description,
      category,
      owner: req.user.id,
    });

    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.find().populate(
      "owner",
      "name email"
    );

    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: "Resource deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
