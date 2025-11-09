import TeacherRepository from "../repositories/TeacherRepository";


const saveTeacher = (teacherModel) => {
    return TeacherRepository.saveTeacher(teacherModel);
}

const getTeacherByID = (id) => {
    return TeacherRepository.getTeacherByID(id);
}

const getAllTeachers = () => {
    return TeacherRepository.getAllTeachers();
}

const deleteTeacherById = (id) => {
    return TeacherRepository.deleteTeacherById(id);
}

const updateTeacherById = (id, userModel) => {
    return TeacherRepository.updateTeacherById(id, teacherModel);
}


const service = {
    saveTeacher,
    getTeacherByID,
    getAllTeachers,
    deleteTeacherById,
    updateTeacherById
}

export default service;