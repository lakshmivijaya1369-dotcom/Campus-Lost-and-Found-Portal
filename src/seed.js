require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Item = require("./models/Item");
async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  let admin = await User.findOne({ email: "admin@campus.edu" });
  if (!admin) admin = await User.create({ name: "Campus Admin", email: "admin@campus.edu", password: await bcrypt.hash("Admin@12345", 12), role: "admin" });
  let demo = await User.findOne({ email: "student@campus.edu" });
  if (!demo) demo = await User.create({ name: "Demo Student", email: "student@campus.edu", password: await bcrypt.hash("Student@123", 12) });
  if (await Item.countDocuments() === 0) {
    const samples = [
      ["Black Bluetooth Headphones","Electronics","Black over-ear headphones in a soft case.","Library, Ground Floor","2026-11-18","found"],
      ["Calculus Textbook","Books","Engineering Mathematics textbook with a blue cover.","Academic Block A, Room 204","2026-11-19","lost"],
      ["University ID Card","ID Cards","Student ID card found near the main entrance.","Main Gate","2026-11-20","found"],
      ["Blue Water Bottle","Accessories","Reusable blue bottle with a silver cap.","Cafeteria","2026-11-20","lost"],
      ["House Keys","Keys","Three keys on a small red keychain.","Sports Complex","2026-11-21","found"],
      ["Grey Hoodie","Clothing","Medium size grey hoodie.","Auditorium","2026-11-21","lost"],
      ["USB-C Charger","Electronics","White 45W USB-C laptop charger.","Computer Lab 2","2026-11-22","found"],
      ["Black Wallet","Accessories","Small black wallet; owner can describe contents.","Parking Area","2026-11-23","lost"],
      ["Notebook","Books","Green spiral notebook with handwritten notes.","CSE Department","2026-11-24","found"],
      ["Wireless Mouse","Electronics","White wireless mouse, USB receiver included.","Student Lounge","2026-11-25","lost"]
    ];
    await Item.insertMany(samples.map(([title,category,description,location,date,type]) => ({ title,category,description,location,date,type,createdBy: demo._id })));
  }
  console.log("Seed complete. Admin: admin@campus.edu / Admin@12345");
  console.log("Demo student: student@campus.edu / Student@123");
  await mongoose.disconnect();
}
seed().catch(e => { console.error(e); process.exit(1); });
