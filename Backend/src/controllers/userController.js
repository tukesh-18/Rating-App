import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import bcrypt from "bcryptjs";

const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong old password" });

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        message: "Password must be 8-16 chars, include 1 uppercase & 1 special char",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    let where = {};
    if (name) where.name = name;
    if (address) where.address = address;

    const stores = await Store.findAll({
      where,
      include: [{
         model: Rating,
         as: "ratings", 
        }],
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const rateStore = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    if (rating < 1 || rating > 5)
      return res.status(400).json({ message: "Rating must be 1-5" });

    const existing = await Rating.findOne({
      where: { userId: req.user.id, storeId },
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing });
    }

    const newRating = await Rating.create({
      userId: req.user.id,
      storeId,
      rating,
    });
    res.status(201).json({ message: "Rating added", rating: newRating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export {rateStore,getStores, updatePassword};