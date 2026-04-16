  import { Request, Response, NextFunction } from "express";
  import jwt from "jsonwebtoken";

  export const authMiddleware = (req: any, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];

      if (!token) {
        return res.status(401).json({ message: "No token" });
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "secretKey"
      );

      req.user = decoded; // 🔥 attach user

      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
  };


//   import { Request, Response, NextFunction } from "express";
// import jwt from "jsonwebtoken";
// import { AppDataSource } from "../config/data-source";
// import { User } from "../modules/user/user.entity";

// export const authMiddleware = async (req: any, res: Response, next: NextFunction) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];
//   console.log('token',token)
//     if (!token) {
//       return res.status(401).json({ message: "No token" });
//     }

//     const decoded: any = jwt.verify(token, "SECRET_KEY");

//     // 🔥 IMPORTANT: relation load karo
//     const userRepo = AppDataSource.getRepository(User);

//     const user = await userRepo.findOne({
//       where: { id: decoded.id },
//       relations: ["college"]   // 🔥 THIS LINE FIXES EVERYTHING
//     });

//     if (!user) {
//       return res.status(401).json({ message: "User not found" });
//     }

//     req.user = user;

//     next();

//   } catch (error) {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };