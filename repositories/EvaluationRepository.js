import Evaluation from "../models/Evaluation.js";

const saveEvaluation = async (EvaluationModel) => {
    const save = await Evaluation.create(EvaluationModel);
    return save;
}

const getAllEvaluations = async () => {
    return await Evaluation.findAll({
        order: [
            ['id', 'ASC']
        ]}
    );
};

const getEvaluationById = async (id) => {
    return await Evaluation.findByPk(id);
};

const deleteEvaluationById = async (id) => {
    return await Evaluation.destroy({where: {id: id}});
};

const updateEvaluationById = async (id, EvaluationModel) => {
    try {
        const result = await Evaluation.update(EvaluationModel, {where: {id: id}});
        if (result[0] === 1) {
            return { message: "Evaluation atualizado com sucesso"};
        } else {
            return { message: "Evaluation not found", status: 404};
        }
    } catch (error) {
        console.log(error);
    }
};


const factory = {
    saveEvaluation,
    getEvaluationById,
    getAllEvaluations,
    deleteEvaluationById,
    updateEvaluationById
}

export default factory;