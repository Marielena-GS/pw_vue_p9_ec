import axios from "axios";

const URL = "http://localhost:8082/vehiculo";

const guardarVehiculo = async (vehiculo) => {
  const response = await axios.post(`${URL}`, vehiculo, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const guardarVehiculoFacade = async (vehiculo) => {
  return await guardarVehiculo(vehiculo);
};
