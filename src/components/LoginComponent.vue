<template>
  <div>
    <label for="usuario">Usuario:</label>
    <input type="text" id="usuario" />
    <label for="password">Contraseña:</label>
    <input type="password" id="password" />
    <label for="rol" id="rol">Rol:</label>
    <input type="text" id="rol" />
    <label for="token" id="token">Token:</label>
    <button v-if="generarToken">Generar</button>
  </div>
</template>

<script>
export default {
  name: "LoginComponent",
  data() {
    return {
      generarToken: false,
    };
  },
  methods: {
    async generarToken() {
      try {
        const response = await fetch("http://localhost:8080/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            usuario: this.usuario,
            password: this.password,
            rol: this.rol,
          }),
        });
        const data = await response.json();
        console.log("Token generado:", data.token);
      } catch (error) {
        console.error("Error al generar el token:", error);
      }
    },
  },
};
</script>

<style></style>
