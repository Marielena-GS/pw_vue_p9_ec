import axios from "axios";

const URL = "http://localhost:8082/auth/token";

const obtenerToken = async (user, password) => {
  const payload = {
    username: user,
    password: password,
  };
  const response = await axios.post(URL, payload);
  return response.data.accessToken;
};

export const obtenerTokenFacade = async (user, password) => {
  return await obtenerToken(user, password);
};
