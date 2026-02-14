const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createRequest,
  getRequests,
} = require("../controllers/requestController");

router.post("/:resourceId", auth, createRequest);
router.get("/", auth, getRequests);

module.exports = router;
