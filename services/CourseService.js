import CourseRepository from "../repositories/CourseRepository";


const saveCourse = (courseModel) => {
    return CourseRepository.saveCourse(courseModel);
}

const getCourseById = (id) => {
    return CourseRepository.getCourseById(id);
}

const getAllCourses = () => {
    return CourseRepository.getAllCourses();
}

const deleteCourseById = (id) => {
    return CourseRepository.deleteCourseById(id);
}

const updateUserById = (id, userModel) => {
    return CourseRepository.updateCourseById(id, courseModel);
}

const service = {
    saveCourse,
    getCourseById,
    getAllCourses,
    deleteCourseById,
    updateUserById
}

export default service;