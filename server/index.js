import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ msg: "Server running" });
});

app.listen(3000, () => console.log("Server on 3000"));