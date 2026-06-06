/*
 * Autor: Alexandra Tr.
 * Fecha: 2026-06-20
 * Descripción: contiene funciones para loguear mensajes en diferentes niveles
 * */
class Logger {
    info(message) {
      console.log(`[INFO] ${message}`);
    }
  
    error(message) {
      console.error(`[ERROR] ${message}`);
    }
  }
  
  module.exports = new Logger();
