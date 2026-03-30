import api from "../api/axios";

export const fetchMedicines = async () => {
  const response = await api.get("medicines/");
  return response.data;
};