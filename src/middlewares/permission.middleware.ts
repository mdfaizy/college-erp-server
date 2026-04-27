export const authorizePermissions = (requiredPermissions: string[]) => {
  return (req: any, res: any, next: any) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 🔥 CORRECT PERMISSION EXTRACTION
    const userPermissions =
      user.roles?.flatMap((r: any) =>
        r.role?.privileges?.map((p: any) => p.permission?.key)
      ).filter(Boolean) || [];

    console.log("USER PERMISSIONS =>", userPermissions);
    console.log("REQUIRED =>", requiredPermissions);

    const hasAccess = requiredPermissions.some((perm) =>
      userPermissions.includes(perm)
    );

    if (!hasAccess) {
      return res.status(403).json({
        message: "Forbidden - No Permission",
      });
    }

    next();
  };
};