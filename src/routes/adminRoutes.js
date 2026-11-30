const router = require("express").Router();
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");
router.use(protect, adminOnly);
router.get("/stats", async (req, res, next) => {
  try {
    const [users, items, lost, found, pendingClaims, approvedClaims] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }), Claim.countDocuments({ status: "pending" }),
      Claim.countDocuments({ status: "approved" })
    ]);
    res.json({ success: true, stats: { users, items, lost, found, pendingClaims, approvedClaims } });
  } catch (e) { next(e); }
});
router.get("/claims", async (req, res, next) => {
  try {
    const claims = await Claim.find().populate("item").populate("claimant", "name email").sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (e) { next(e); }
});
router.patch("/items/:id/status", async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["open", "claimed", "returned", "closed"].includes(status)) return res.status(400).json({ success: false, message: "Invalid item status" });
    const item = await Item.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    res.json({ success: true, item });
  } catch (e) { next(e); }
});
module.exports = router;
