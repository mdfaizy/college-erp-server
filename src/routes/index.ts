    // src/routes/index.ts

    import { Router } from "express";
    import permissionRoutes from "../modules/permission/permission.routes";
    import roleRoutes from "../modules/role/role.routes";
    import roleFormConfigRoute from "../modules/role-form-configs/roleformConfig.routes";
    import authRoutes from "../modules/auth/auth.routes";
    import userRoutes from "../modules/user/user.routes";
    import collegeRoutes from "../modules/college/college.route"
    import teacherRoutes from "../modules/teacher/teacher.routes"
    import courceRoutes from "../modules/course/course.routes"
    import departmentRoutes from "../modules/department/department.routes"
    import semesterRoutes from "../modules/semester/semester.routes"
    import sessionRoutes from "../modules/session/session.routes"
    import studentRoutes from "../modules/student/student.routes"
    import attendanceRoutes from "../modules/attendance/attendance.routes"
    import subjectRoutes from "../modules/subject/subject.routes";
    import hostelRoutes from "../modules/hostel/hostel.routes"
    import feesRoutes from "../modules/fee/fee.routes"
    import resultRoutes from "../modules/result/result.routes"
    import paymentRoutes from "../modules/payment/payment.routes"
    const router = Router();

    // ✅ All routes
    router.use("/permissions", permissionRoutes);
    router.use("/roles", roleRoutes);
    router.use("/role-form-config",roleFormConfigRoute)
    router.use("/auth", authRoutes);     // 🔐 auth routes
    router.use("/users", userRoutes);   // 👤 user routes
    router.use("/college", collegeRoutes);
    router.use("/teachers", teacherRoutes)
    router.use("/course", courceRoutes)

    router.use("/department", departmentRoutes)

    router.use("/semester", semesterRoutes)
    router.use("/session", sessionRoutes)

    router.use("/students", studentRoutes)

    router.use("/attendance",attendanceRoutes)

router.use("/subjects", subjectRoutes);
    router.use("/hostel",hostelRoutes);
    router.use('/fees',feesRoutes);
    router.use("/result",resultRoutes)
router.use(
  "/payments",
  paymentRoutes
);
    export default router;