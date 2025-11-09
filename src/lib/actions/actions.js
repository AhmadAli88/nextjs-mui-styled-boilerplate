import instance from "../api-instance";


export const addAPI = async (payload, token) => {
  return await instance.post(`/addOrUpdate`, payload, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      Authorization: `Bearer ${token}`,
    },
  });
};
export const getById = async (payload, token) => {
  return await instance.post(`/addOrUpdate`, payload, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      Authorization: `Bearer ${token}`,
    },
  });
};
