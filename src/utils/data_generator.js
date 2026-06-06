/*
 * Autor: Alexandra Tr.
 * Fecha: 2026-06-20
 * Descripción: contiene funciones para generar datos de prueba
 * */

function generateUser() {

    const timestamp = Date.now();

    return {
        name: `Alexandra ${timestamp}`,
        email: `alexandra${timestamp}@mail.com`,
        gender: "female",
        status: "active"
    };
}

module.exports = {
    generateUser
};