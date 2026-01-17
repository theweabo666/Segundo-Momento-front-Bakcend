import express from "express";
import path from "path";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());

// API
app.use("/api", authRoutes);

// Front estatico
const publicDir = path.join(process.cwd(), "public");
app.use(express.static(publicDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Demo polimorfismo: http://localhost:${PORT}/api/demo-polimorfismo`);
});
