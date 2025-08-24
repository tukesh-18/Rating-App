import Store from "../models/Store.js";
import Rating from "../models/Rating.js";
import User from "../models/User.js";

const getDashboard = async (req, res) => {
  try {
    const store = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!store) return res.status(404).json({ message: "No store found" });

    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [User],
    });

    const avgRating =
      ratings.reduce((acc, r) => acc + r.rating, 0) / (ratings.length || 1);

    res.json({ store, ratings, avgRating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default getDashboard;