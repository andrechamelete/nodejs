import { express } from "express";
let router = express.Router();

import EvaluationService from "../services/EvaluationService.js";

router.post("/addEvaluation", async function (req, res) {
    const evaluationModel = {
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        gender: req.body.gender
    };

    const evaluation = await EvaluationService.saveEvaluation(evaluationModel);
    return res.status(200).json(evaluation);
});

router.get("/getAllEvaluations", async function (req, res) {
    const allEvaluations = await EvaluationService.getAllEvaluations();
    return res.status(200).json(allEvaluations);
});

router.get("/evaluation/:id", async function (req, res) {
    const evaluation = await EvaluationService.getEvaluationById(req.params.id);
    return res.status(200).json(evaluation);
});

router.delete("/deleteEvaluation/:id", async function (req, res) {
    const evaluation = await EvaluationService.deleteEvaluationById(req.params.id);
    return res.status(200).json(evaluation);
});

router.put("/updateEvaluationById", async function (req, res) {
    const evaluationModel = {
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        gender: req.body.gender
    };

    const evaluation = await EvaluationService.updateEvaluationById(req.params.id ,evaluationModel);
    return res.status(200).json(evaluation);
});

export default router;