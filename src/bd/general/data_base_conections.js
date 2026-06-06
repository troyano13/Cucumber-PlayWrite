/*
* Autor: Alexandra Tr.
* Fecha: 2024-06-20
* Descripción: Configuración para las conexion de la BBBDD
* Versión: 1.0
* */
const { Pool } = require("pg");
require("dotenv").config();
const logger = require("../../utils/logger");

class DataBaseConnection {
  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER_POSTGRES,
      host: process.env.DB_HOST_POSTGRES,
      database: process.env.DB_NAME_POSTGRES,
      password: process.env.DB_PASSWORD_POSTGRES,
      port: process.env.DB_PORT_POSTGRES,
      ssl: { rejectUnauthorized: false },
    });
  }

  async connect() {
    try {
      if (!this.client) {
        this.client = await this.pool.connect();
        logger.info("Conexión a la base de datos establecida a Postgres...");
      }
    } catch (error) {
      console.error("Error al conectar a la base de datos de Postgres:", error.message);
      throw error;
    }
  }

  async executeQuery(query, params = []) {
    if (!Array.isArray(params)) {
      throw new Error("Los parámetros deben ser un array.");
    }
    if (!this.client) {
      throw new Error(
        "No se ha establecido una conexión a la base de datos_queryUtils a Postgres"
      );
    }
    try {
      console.log(
        `Executing query: ${query} with params: ${JSON.stringify(params)}`
      );
      return await this.client.query(query, params);
    } catch (error) {
      console.error("Error ejecutando la consulta a Postgres:", error.message);
      throw error;
    }
  }

  async closeConnection() {
    try {
      if (this.client) {
        this.client.release();
        this.client = null;
        logger.info("Conexión cerrada.");
      }
    } catch (error) {
      console.error("Error al cerrar la conexión a Postgres:", error.message);
      throw error;
    }
  }
}

module.exports = DataBaseConnection;
