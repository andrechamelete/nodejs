import express from "express";
let router = express.Router();

import userController from "./UserController";
import teacherControler from "./TeacherController";
import courseController from "./CourseController";
import evaluationControler from "./EvaluationController";

router.get("/", function(req, res){
    console.log("oi!");
    res.status(200).json({message: "oi!"});
});

router.use("/", userController);
router.use("/", teacherControler);
router.use("/", courseController);
router.use("/", evaluationControler);

export default router;