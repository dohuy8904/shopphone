import Banner from "../models/banner.model.js";

export const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find();
    res.json(banners);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi lấy banner" });
  }
};

export const createBanner = async (req, res) => {
  try {
    const banner = await Banner.create(req.body);
    res.status(201).json(banner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi tạo banner" });
  }
};
