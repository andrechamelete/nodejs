import EvaluationRepository from "../repositories/EvaluationRepository";


const saveEvaluation = (evaluationModel) => {
    return EvaluationRepository.saveEvluation(evaluationModel);
}

const getEvaluationById = (id) => {
    return EvaluationRepository.getEvaluationById(id);
}

const getAllEvaluations = () => {
    return EvaluationRepository.getAllEvaluations();
}

const deleteEvaluaionById = (id) => {
    return EvaluationRepository.deleteEvaluaionById(id);
}

const updateEvaluationById = (id, userModel) => {
    return EvaluationRepository.updateEvaluationById(id, evaluationModel);
}


const service = {
    saveEvaluation,
    getEvaluationById,
    getAllEvaluations,
    deleteEvaluaionById,
    updateEvaluationById
}

export default service;