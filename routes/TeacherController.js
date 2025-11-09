import { express } from "express";
let router = express.Router();

import TeacherService from "../services/TeacherService.js";

router.post("/addTeacher", async function (req, res) {
    const teacherModel = {
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        gender: req.body.gender
    };

    const teacher = await TeacherService.saveTeacher(teacherModel);
    return res.status(200).json(teacher);
});

router.get("/getAllTeachers", async function (req, res) {
    const allTeachers = await TeacherService.getAllTeachers();
    return res.status(200).json(allTeachers);
});

router.get("/teacher/:id", async function (req, res) {
    const teacher = await TeacherService.getTeacherById(req.params.id);
    return res.status(200).json(teacher);
});

router.delete("/deleteTeacher/:id", async function (req, res) {
    const teacher = await TeacherService.deleteTeacherById(req.params.id);
    return res.status(200).json(teacher);
});

router.put("/updateTeacherById", async function (req, res) {
    const teacherModel = {
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        gender: req.body.gender
    };

    const teacher = await TeacherService.updateTeacherById(req.params.id ,teacherModel);
    return res.status(200).json(teacher);
});

export default router;