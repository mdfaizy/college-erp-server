import "reflect-metadata"
import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express"
import { AppDataSource } from "./config/data-source"
import { User } from "./modules/user/user.entity"
import routes from "./routes/index";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express()

app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json())

AppDataSource.initialize()
  .then(() => {
    console.log("DB Connected ✅")

    app.get("/users", async (req: Request, res: Response) => {
      const users = await AppDataSource.getRepository(User).find()
      res.json(users)
    })

    app.post("/users", async (req: Request, res: Response) => {
      const repo = AppDataSource.getRepository(User)
      const user = repo.create(req.body)
      await repo.save(user)
      res.json(user)
    })

    app.use("/api", routes);

    app.listen(5000, () => {
      console.log("Server running on http://localhost:5000 🚀")
    })
  })
  .catch((err) => console.log(err))