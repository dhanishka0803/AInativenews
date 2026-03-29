const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/news", require("./routes/news"));
app.use("/api/ai", require("./routes/ai"));

app.get("/api/health", (_, res) => res.json({ status: "ok", platform: "ET Native News" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`ET Native News API running on port ${PORT}`));
