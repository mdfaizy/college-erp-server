
// export function getCollegeFilter(user: any) {

//   const isSuperAdmin = user.roles?.some(
//     (r: any) => r.role.name === "SUPER_ADMIN"
//   );

//   if (isSuperAdmin) {
//     return {}; // 🔥 no filter → full access
//   }

//   return { college: { id: user.collegeId } };
// }


export function getCollegeFilter(user: any) {

  // 🔥 SAFETY CHECK
  if (!user) {
    return {}; // ya throw error if strict
  }

  const isSuperAdmin = user?.roles?.some(
    (r: any) => r?.role?.name === "SUPER_ADMIN"
  );

  if (isSuperAdmin) {
    return {};
  }

  return {
    college: {
      id: user?.collegeId,
    },
  };
}