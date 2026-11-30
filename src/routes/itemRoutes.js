const router = require("express").Router();
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.get("/", async (req, res, next) => {
  try {
    const { q, category, location, type, sort = "newest", page = 1, limit = 30 } = req.query;
    const filter = {};
    if (q) filter.$or = [{ title: { $regex: q, $options: "i" } }, { description: { $regex: q, $options: "i" } }, { location: { $regex: q, $options: "i" } }];
    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (type) filter.type = type;
    const safeLimit = Math.min(Math.max(Number(limit) || 30, 1), 100);
    const sortOrder = sort === "oldest" ? 1 : -1; // Custom feature: date sorting
    const items = await Item.find(filter).populate("createdBy", "name").sort({ date: sortOrder, createdAt: -1 }).skip((Math.max(Number(page)||1,1)-1)*safeLimit).limit(safeLimit);
    const total = await Item.countDocuments(filter);
    res.json({ success: true, total, page: Number(page)||1, items });
  } catch (e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    const items = await Item.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate("createdBy", "name");
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    res.json({ success: true, item });
  } catch (e) { next(e); }
});
router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const { title, category, description, location, date, type, imageUrl } = req.body;
    if (!title || !category || !description || !location || !date || !type) return res.status(400).json({ success: false, message: "All fields except image are required" });
    const image = req.file ? `/uploads/${req.file.filename}` : (imageUrl || "");
    const item = await Item.create({ title, category, description, location, date, type, imageUrl: image, createdBy: req.user._id });
    res.status(201).json({ success: true, message: "Item report created", item });
  } catch (e) { next(e); }
});
router.patch("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    if (String(item.createdBy) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ success: false, message: "You can update only your own item" });
    const allowed = ["title", "category", "description", "location", "date", "type", "imageUrl", "status"];
    allowed.forEach(key => { if (req.body[key] !== undefined) item[key] = req.body[key]; });
    await item.save();
    res.json({ success: true, message: "Item updated", item });
  } catch (e) { next(e); }
});
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    if (String(item.createdBy) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ success: false, message: "You can delete only your own item" });
    await Claim.deleteMany({ item: item._id });
    await item.deleteOne();
    res.json({ success: true, message: "Item and related claims deleted" });
  } catch (e) { next(e); }
});
module.exports = router;
