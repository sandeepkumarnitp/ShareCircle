const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createResource,
  getResources,
  deleteResource,
} = require("../controllers/resourceController");

router.get("/", getResources);
router.post("/", auth, createResource);
router.delete("/:id", auth, deleteResource);

module.exports = router;
