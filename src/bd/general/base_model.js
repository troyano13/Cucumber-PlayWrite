/*
* Autor: Alexandra Tr.
* Fecha: 2024-06-20
* Descripción: Configuración base model para BBDD
* Versión: 1.0
* */
class BaseModel {
  constructor(data) {
      // Asigna dinámicamente las propiedades del objeto
      Object.keys(data).forEach(key => {
          this[key.toLowerCase()] = data[key];
      });
  }

  // Genera una representación en formato de texto de la instancia actual
  toString() {
      const props = Object.entries(this).map(([key, value]) => `${key}=${value}`).join(', ');
      return `${this.constructor.name}(${props})`;
  }
}

// Función generadora para crear clases dinámicamente
function createModelClass(className) {
  return class extends BaseModel {
      constructor(data) {
          super(data);  // Llama al constructor de BaseModel
      }
  };
}

module.exports = { BaseModel, createModelClass };
