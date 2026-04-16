// import { Request, Response } from "express";
// import { AuthService } from "./auth.service";

// const authService = new AuthService();

// export class AuthController {

//   // ✅ REGISTER
//   async register(req: Request, res: Response) {
//     try {
//       const user = await authService.register(req.body);

//       res.status(201).json({
//         message: "User registered successfully",
//         user
//       });

//     } catch (err: any) {
//       res.status(400).json({ message: err.message });
//     }
//   }

//   // ✅ LOGIN
//   async login(req: Request, res: Response) {
//     try {
//       const { user, token } = await authService.login(req.body);

//       // 🍪 Cookie set
//       res.cookie("token", token, {
//         httpOnly: true,
//         secure: false,
//         sameSite: "lax"
//       });

//       res.json({
//         message: "Login successful",
//         user,
//         token
//       });

//     } catch (err: any) {
//       res.status(401).json({ message: err.message });
//     }
//   }

//   // ✅ LOGOUT
//   async logout(req: Request, res: Response) {
//     res.clearCookie("token");
//     res.json({ message: "Logged out successfully" });
//   }
// }



import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const authService = new AuthService();

export class AuthController {

  async register(req: Request, res: Response) {
    try {
      const data = await authService.register(req.body);

      res.status(201).json({
        message: "College & Admin created successfully",
        data
      });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }


  // async register(req: Request, res: Response) {
  //   try {
  //     const data = await authService.register(req.body);

  //     res.status(201).json(data);

  //   } catch (err: any) {
  //     res.status(400).json({
  //       message: err.message,
  //     });
  //   }
  // }

  // async verifyEmailAndSetPassword(
  //   req: Request,
  //   res: Response
  // ) {
  //   try {
  //     const data =
  //       await authService.verifyEmailAndSetPassword(
  //         req.body.token,
  //         req.body.password
  //       );

  //     res.json(data);

  //   } catch (err: any) {
  //     res.status(400).json({
  //       message: err.message,
  //     });
  //   }
  // }
async login(req: Request, res: Response) {
  try {
    const { user, accessToken, refreshToken } =
    
      await authService.login(req.body);

      console.log("SETTING COOKIE:", refreshToken);
    // res.cookie("refreshToken", refreshToken, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === "production",
    //   sameSite: "lax",
    //   maxAge: 7 * 24 * 60 * 60 * 1000,
    // });

    res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
    res.json({
      message: "Login successful",
      user,
      accessToken,
    });

  } catch (err: any) {
    res.status(401).json({
      message: err.message,
    });
  }
}
  async me(req: any, res: Response) {
  try {
    const user = await authService.me(req.user.id);

    res.json({
      message: "User fetched successfully",
      user,
    });

  } catch (err: any) {
    res.status(401).json({
      message: err.message,
    });
  }
}

async refreshToken(req: Request, res: Response) {
  try {

    console.log("COOKIES:", req.cookies);
    const refreshToken = req.cookies.refreshToken;

    const data = await authService.refreshToken(
      refreshToken
    );

    res.json(data);

  } catch (err: any) {
    res.status(401).json({
      message: err.message,
    });
  }
}
async forgotPassword(req: Request, res: Response) {
    try {
      const data = await authService.forgotPassword(req.body.email);

      res.json(data);
    } catch (err: any) {
      res.status(400).json({
        message: err.message,
      });
    }
  }

  async resetPassword(req: Request, res: Response) {
    try {
      const data = await authService.resetPassword(
        req.body.token,
        req.body.password
      );

      res.json(data);
    } catch (err: any) {
      res.status(400).json({
        message: err.message,
      });
    }
  }
async logout(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies.refreshToken;

    const data = await authService.logout(
      refreshToken
    );

    res.clearCookie("refreshToken");

    res.json(data);

  } catch (err: any) {
    res.status(400).json({
      message: err.message,
    });
  }
}
}