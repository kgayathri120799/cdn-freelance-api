import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import freelancerRoutes from "./routes/freelancerRoutes";

const app = express();

app.use(cors());
app.use(express.json());

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected");

    app.use("/freelancers", freelancerRoutes);

    app.listen(3000, () => {
      console.log("🚀 Server running at http://localhost:3000");
    });
  })
  .catch((err) => console.error("DB Error:", err));
