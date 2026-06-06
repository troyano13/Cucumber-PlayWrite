/*
 * Autor: Alexandra Tr.
 * Fecha: 2024-06-20
 * Descripción: Configuración metodos utiles para la conexion a la BBDD
 * Versión: 1.0
 * */
const DataBaseConnection = require("../../bd/general/data_base_conections.js");
const { BaseModel } = require("./base_model"); //
require("dotenv").config();
const schema = process.env.SCHEMA;
const logger = require("../../utils/logger.js");


logger.info("Schema to Postgres...."  + process.env.SCHEMA);

class QueriesUtils {
  constructor() {
    this.db = new DataBaseConnection(); // Instancia de DataBaseConnection
    this.db.connect(); // Establece conexión al inicializar
  }

  /**
   * Realiza una consulta SELECT genérica.
   * @param {string} table - Nombre de la tabla.
   * @param {string} [columns='*'] - Columnas a seleccionar.
   * @param {string} [condition=''] - Condición de la consulta.
   * @param {Array} [params=[]] - Parámetros para la consulta.
   * @returns {Array} Filas obtenidas de la consulta.
   */
  async select(table, columns, condition, params) {
    try {
      const query = `SELECT ${columns} FROM "${schema}"."${table}" WHERE ${condition}`;
      console.log("Ejecutando query:", query, "..con parámetros:", params);
      const result = await this.db.executeQuery(query, params);
      return result.rows;
    } catch (error) {
      console.error("Error ejecutando query:", error.message);
      throw error;
    }
  }

  /**
   * Realiza una consulta UPDATE genérica.
   * @param {string} table - Nombre de la tabla.
   * @param {Object} values - Valores a actualizar.
   * @param {string} condition - Condición para el UPDATE.
   * @param {Array} [params=[]] - Parámetros adicionales.
   * @returns {Object} Resultado de la consulta.
   */
  async update(table, values, condition, params = []) {
    const setClause = Object.keys(values)
      .map((key, idx) => `"${key}" = $${idx + 1}`)
      .join(", ");
    const query = `UPDATE "${table}" SET ${setClause} WHERE ${condition}`;
    const queryParams = [...Object.values(values), ...params];
    console.log("Executing UPDATE query:", query, "with params:", queryParams);

    try {
      return await this.db.executeQuery(query, queryParams);
    } catch (error) {
      console.error("Error en UPDATE query:", error.message);
      throw error;
    }
  }

}

module.exports = new QueriesUtils();
