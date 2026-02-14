const Request = require("../models/Request");
const Resource = require("../models/Resource");

exports.createRequest = async (req, res) => {
  try {
    const { message } = req.body;

    const request = await Request.create({
      resource: req.params.resourceId,
      requester: req.user.id,
      message,
    });

    await Resource.findByIdAndUpdate(req.params.resourceId, {
      status: "requested",
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("resource")
      .populate("requester", "name email");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
