import { axiosInstance as axios } from "../../../../lib/axios";
import { ErrorToast } from "../../components/toast";

export const addNewTask = async (form) => {
  try {
    const response = await axios.post("/task/create", form);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const getAllTasks = async (projId) => {
  try {
    const response = await axios.get(`/task/${projId}/all`);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const getAllTasksByColumn = async (boardId) => {
  try {
    const response = await axios.get(`/task/${boardId}/by-board`);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const getTaskById = async (taskId) => {
  try {
    const response = await axios.get(`/task/${taskId}`);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const updateTaskById = async (taskId, form) => {
  try {
    const response = await axios.patch(`/task/${taskId}/update`, form);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const addNewSubTask = async (form) => {
  try {
    const response = await axios.post("/task/create", form);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const getAllSubTasks = async (taskId) => {
  try {
    const response = await axios.get(`/task/${taskId}/subtasks`);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const updateTaskStatus = async (form, taskId) => {
  try {
    const response = await axios.patch(`/task/${taskId}/re-order`, form);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};

export const deleteTask = async (taskId) => {
  try {
    const response = await axios.delete(`/task/${taskId}/delete`);
    return response;
  } catch (error) {
    ErrorToast(error.message);
    throw error.response?.data || error.message;
  }
};
