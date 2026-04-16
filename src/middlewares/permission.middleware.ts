export const authorizePermissions = (permissions: string[]) => {
  return (req: any, res: any, next: any) => {
    const user = req.user;

    const userPermissions =
      user.roles?.flatMap((r: any) =>
        r.role.privileges.map((p: any) => p.permission.name)
      ) || [];

    const hasAccess = permissions.some((p) =>
      userPermissions.includes(p)
    );

    if (!hasAccess) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};