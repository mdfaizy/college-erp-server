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

    const router = Router();
    const controller = new StudentController();

    router.post(
    "/",
    authMiddleware,
    controller.create.bind(controller)
    );

    router.get(
    "/",
    authMiddleware,
    controller.getAll.bind(controller)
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
    controller.getById.bind(controller)
    );

    router.post(
    "/:id/promote",
    authMiddleware,
    controller.promote.bind(controller)
    );

    export default router;