import { Request, Response } from "express";
import { UserService } from "./user.service";
import { AuthRequest } from "../../types/authRequest";
const userService = new UserService();

export class UserController {

  

 async getAll(req: any, res: Response) {
  try {
    const users = await userService.getUsers(req.user); // 🔥 pass user
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
}



// async toggleStatus(req: Request, res: Response) {
//   try {
//     const id = Number(req.params.id);

//     const updatedUser =
//       // await userService.toggleUserStatus(id);
//       await userService.toggleUserStatus(id, req.user);

//     res.status(200).json({
//       success: true,
//       message: "User status updated successfully",
//       data: updatedUser,
//     });

//   } catch (err: any) {
//     res.status(400).json({
//       success: false,
//       message: err.message,
//     });
//   }
// }

async toggleStatus(req: AuthRequest, res: Response) {
  try {
    const id = Number(req.params.id);

    const updatedUser =
      await userService.toggleUserStatus(id, req.user);

    res.status(200).json({
      success: true,
      message: "User status updated successfully",
      data: updatedUser,
    });

  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
}


async create(req: any, res: Response) {
    try {
      const user = await userService.createUser(req.body, req.user);

      res.status(201).json({
        message: "User created successfully",
        user
      });

    } catch (err: any) {
      res.status(400).json({
        message: err.message
      });
    }
  }
}