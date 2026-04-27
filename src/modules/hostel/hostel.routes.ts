// // import { Router } from "express";
// // import { HostelController } from "./hostel.controller";

// // const router = Router();
// // const controller = new HostelController();

// // router.post("/create-hostel", controller.createHostel);
// // router.post("/create-floor", controller.createFloor);
// // router.post("/create-room", controller.createRoom);

// // router.post("/assign", controller.assignHostel);
// // router.post("/transfer", controller.transferHostel);

// // export default router;



// import { Router } from "express";
// import { HostelController } from "./hostel.controller";
// import { validateDto } from "../../middlewares/validateDto";

// import { CreateHostelDto } from "./dto/create-hostel.dto";
// import { CreateFloorDto } from "./dto/create-floor.dto";
// import { CreateRoomDto } from "./dto/create-room.dto";
// import { AssignHostelDto } from "./dto/assign-hostel.dto";
// import { TransferHostelDto } from "./dto/transfer-hostel.dto";
// import { authMiddleware } from "../../middlewares/auth.middleware";

// const router = Router();
// const controller = new HostelController();

// router.post(
//   "/create-hostel",
//     authMiddleware,
//   validateDto(CreateHostelDto),
//   controller.createHostel
// );
// router.get("/list", authMiddleware, controller.getHostels);

// router.get(
//   "/floors/:hostelId",
//   authMiddleware,
//   controller.getFloorsByHostel
// );
// router.post(
//   "/create-floor",
//   validateDto(CreateFloorDto),
//   controller.createFloor
// );
// router.get("/rooms", controller.getRooms);  
// router.post(
//   "/create-room",
//   validateDto(CreateRoomDto),
//   controller.createRoom
// );

// router.post(
//   "/assign",
//   validateDto(AssignHostelDto),
//   controller.assignHostel
// );

// router.post(
//   "/transfer",
//   validateDto(TransferHostelDto),
//   controller.transferHostel
// );

// router.get(
//   "/allocations",
//   controller.getAllocations
// );

// router.get(
//   "/history",
//   controller.getTransferHistory
// );

// router.get(
//   "/all",
//   controller.listHostels
// );

// router.put(
//   "/update/:id",
//   controller.updateHostel
// );

// router.patch(
//   "/toggle/:id",
//   controller.toggleHostel
// );

// router.delete(
//   "/delete/:id",
//   controller.deleteHostel
// );

// router.get(
//   "/rooms-by-floor/:floorId",
//   controller.getRoomsByFloor
// );


// router.get("/floors", controller.listFloors);

// router.patch(
//   "/floor-toggle/:id",
//   controller.toggleFloor
// );

// router.delete(
//   "/floor-delete/:id",
//   controller.deleteFloor
// );


// router.get(
//   "/my-allocation/:studentId",
//   controller.getStudentAllocation
// );

// router.get(
//   "/allocation-filter",
//   controller.getFilteredAllocations
// );
// export default router;


import { Router } from "express";
import { HostelController } from "./hostel.controller";

const router = Router();
const controller = new HostelController();

router.post("/create-hostel", controller.createHostel);
router.post("/assign", controller.assignHostel);
router.post("/transfer", controller.transferHostel);

router.get("/list", controller.getHostels);
router.get("/allocations", controller.getAllocations);

export default router;