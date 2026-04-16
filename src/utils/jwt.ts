import jwt from "jsonwebtoken";

export const generateAccessToken = (user: any) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      collegeId: user.college?.id || null,
      roles: user.roles.map((r: any) => r.role.name),
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "15m",
    }
  );
};

export const generateRefreshToken = (user: any) => {
  return jwt.sign(
    {
      id: user.id,
    },
    process.env.JWT_REFRESH_SECRET!,
    {
      expiresIn: "7d",
    }
  );
};