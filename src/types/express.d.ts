// src/types/express.d.ts

import { User } from "../modules/user/user.entity";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export {};