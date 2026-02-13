<template>
  <div>
    <h1>Guardar Vehiculo</h1>

    <div class="auth-form">
      <label for="usuario">Usuario:</label>
      <input id="usuario" type="text" v-model="usuario" />

      <label for="password">Contraseña:</label>
      <input id="password" type="password" v-model="password" />

      <button @click="obtenerToken">Obtener Token</button>

      <label for="token">Token:</label>
      <input id="token" type="text" v-model="token" readonly />
    </div>

    <div class="vehiculo-form">
      <label for="marca">Marca:</label>
      <input id="marca" type="text" v-model="marca" />

      <label for="chasis">Chasis:</label>
      <input id="chasis" type="text" v-model="chasis" />

      <label for="fechaMatricula">Fecha Matricula:</label>
      <input id="fechaMatricula" type="date" v-model="fechaMatricula" />

      <button @click="guardarVehiculo">Guardar</button>
    </div>

    <table>
      <thead>
        <tr>
          <th>Id</th>
          <th>Marca</th>
          <th>Chasis</th>
          <th>Fecha Matricula</th>
          <th>Accion</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="vehiculo in vehiculos" :key="vehiculo.id">
          <td>{{ vehiculo.id }}</td>
          <td>{{ vehiculo.marca }}</td>
          <td>{{ vehiculo.chasis }}</td>
          <td>{{ vehiculo.fechaMatricula }}</td>
          <td>
            <button @click="eliminarVehiculo(vehiculo.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { obtenerTokenFacade } from "../../clients/Autorizacion.js";

export default {
  data() {
    return {
      vehiculos: [],
      usuario: "",
      password: "",
      token: "",
      marca: "",
      chasis: "",
      fechaMatricula: "",
    };
  },
  mounted() {
    this.obtenerVehiculos();
  },

  methods: {
    async obtenerVehiculos() {
      try {
        const response = await fetch("http://localhost:8080/vehiculo");
        this.vehiculos = await response.json();
      } catch (error) {
        console.error("Error al obtener los vehículos:", error);
      }
    },
    async eliminarVehiculo(id) {
      if (!this.token) {
        console.warn("No hay token. Genera uno antes de borrar.");
        return;
      }
      try {
        const response = await fetch(`http://localhost:8080/vehiculo/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        });
        if (!response.ok) {
          const err = await response.text();
          throw new Error(err + "Error al eliminar vehículo");
        }
        await this.obtenerVehiculos();
      } catch (error) {
        console.error("Error al eliminar el vehículo", error);
      }
    },
    async guardarVehiculo() {
      if (!this.token) {
        console.warn("No hay token");
        return;
      }
      const payload = {
        marca: this.marca,
        chasis: this.chasis,
        fechaMatricula: this.fechaMatricula,
      };
      try {
        const response = await fetch("http://localhost:8080/vehiculo", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.token}`,
          },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          const err = await response.text();
          throw new Error(err + "Error al guardar vehículo");
        }
        this.marca = "";
        this.chasis = "";
        this.fechaMatricula = "";
        await this.obtenerVehiculos();
      } catch (error) {
        console.error("Error al guardar vehículo:", error);
      }
    },
    async obtenerToken() {
      try {
        const tk = await obtenerTokenFacade(this.usuario, this.password);
        this.token = tk;
      } catch (error) {
        console.error("Error al obtener token:", error);
        this.token = "";
      }
    },
  },
};
</script>

<style scoped>
.auth-form {
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  align-content: center;
  gap: 0.5rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px;
}
</style>
