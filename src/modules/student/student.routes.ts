// import { Router } from "express";
// import { StudentController } from "./student.controller";
// import { authMiddleware } from "../../middlewares/auth.middleware";
// const router = Router();
// const controller = new StudentController();

// router.post("/create",authMiddleware, controller.create);
// router.get("/", authMiddleware,controller.getAll);        // ✅ ALL STUDENTS
// router.get("/:id",authMiddleware, controller.getById);  
// router.post("/promote/:id", controller.promote);
// export default router;




// import { Router } from "express";
// import { StudentController } from "./student.controller";
// import { authMiddleware } from "../../middlewares/auth.middleware";

// const router = Router();
// const controller = new StudentController();

// router.post(
//   "/",
//   authMiddleware,
//   controller.create.bind(controller)
// );
// router.get("/", authMiddleware,controller.getAll);  
// router.get(
//   "/me",
//   authMiddleware,
//   controller.getById.bind(controller)
// );
// router.put(
//   "/complete-profile",
//   authMiddleware,
//   controller.completeProfile.bind(controller)
// );
// router.post(
//   "/:id/promote",
//   authMiddleware,
//   controller.promote.bind(controller)
// );

// export default router;



    import { Router } from "express";
    import { StudentController } from "./student.controller";
    import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorizePermissions } from "../../middlewares/permission.middleware";

    const router = Router();
    const controller = new StudentController();

    router.post(
    "/",
    authMiddleware,
    authorizePermissions(["CREATE_STUDENT"]),
    controller.create.bind(controller)
    );

    router.get(
    "/",
    authMiddleware,
    // authorizePermissions(["VIEW_STUDENT"]),
    controller.getAll.bind(controller)
    );

    router.put(
  "/:id",
  authMiddleware,
  // authorizePermissions(["EDIT_STUDENT"]),
  controller.update.bind(controller)
);
    router.get(
    "/me",
    authMiddleware,
    controller.getMyProfile.bind(controller)
    );

    router.put(
    "/complete-profile",
    authMiddleware,
    controller.updateMyProfile.bind(controller)
    );

    router.get(
    "/:id",
    authMiddleware,
    authorizePermissions(["VIEW_STUDENT"]),
    controller.getById.bind(controller)
    );

    router.post(
    "/:id/promote",
    authMiddleware,
    authorizePermissions(["EDIT_STUDENT"]),
    controller.promote.bind(controller)
    );

    router.get(
  "/by-semester/:semesterId",
  authMiddleware,
   authorizePermissions(["VIEW_STUDENT"]),
  controller.getStudentsBySemester.bind(
    controller
  )
);  

    export default router;