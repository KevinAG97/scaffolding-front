import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const patientsService = {
  async getAllPatients(page = 0) {
    const endpoint = `${API_URL}/pacientes${
      page > 1 ? "?offset=" + (page - 1) * 30 : ""
    }`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.get(endpoint, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },

  async getPatientById(patientId) {
    let endpoint = `${API_URL}/pacientes/${patientId}`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.get(endpoint, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },

  async getPatientByName(patientName) {
    let endpoint = `${API_URL}/pacientes?paciente=${patientName}`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.get(endpoint, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },

  async postPatient(patientData) {
    const endpoint = `${API_URL}/pacientes`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.post(endpoint, patientData, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },

  async editPatient(patientId, patientData) {
    const endpoint = `${API_URL}/pacientes/${patientId}`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.put(endpoint, patientData, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },

  async deletePatient(patientId) {
    const endpoint = `${API_URL}/pacientes/${patientId}`;
    const user = JSON.parse(localStorage.getItem("user"));

    return axios.delete(endpoint, {
      headers: { authorization: `Bearer ${user.access}` },
    });
  },
};

export default patientsService;
