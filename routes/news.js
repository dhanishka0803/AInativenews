const express = require("express");
const router = express.Router();
const news = require("../data/news.json");
const { translateArticle } = require("../services/aiService");

router.get("/", (req, res) => {
  const { userType, category, lang = "en" } = req.query;
  let filtered = news;
  if (userType) filtered = filtered.filter((n) => n.userTypes.includes(userType));
  if (category) filtered = filtered.filter((n) => n.category === category);
  const translated = filtered.map((a) => translateArticle(a, lang));
  res.json(translated);
});

router.get("/:id", (req, res) => {
  const { lang = "en" } = req.query;
  const article = news.find((n) => n.id === req.params.id);
  if (!article) return res.status(404).json({ error: "Not found" });
  res.json(translateArticle(article, lang));
});

module.exports = router;
