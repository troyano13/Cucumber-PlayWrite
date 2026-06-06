/*
 * Autor: Alexandra Troyano.
 * Fecha: 2025-06-20
 * Descripción: Definiciones de pasos para los escenarios de crud de usuarios en GoRest.
 * Versión: 1.1
 */
const { generateUser } = require("../../utils/dataGenerator");
const context = require("../../utils/testContext");

let response;
let responseBody;

When(
    "creo un nuevo usuario en GoRest",
    async function () {

        context.createdUser = generateUser();

        response =
            await GoRestTask.createUser(
                context.createdUser
            );

        responseBody =
            await response.json();

        context.userId =
            responseBody.id;

    }
);

Then(
    "el usuario debe crearse correctamente",
    async function () {

        expect(response.status()).toBe(201);

        expect(responseBody.id)
            .toBeDefined();

        expect(responseBody.email)
            .toBe(context.createdUser.email);

        expect(responseBody.name)
            .toBe(context.createdUser.name);

    }
);

When(
    "consulto el usuario creado",
    async function () {

        response =
            await GoRestTask.getUser(
                context.userId
            );

        responseBody =
            await response.json();

    }
);

Then(
    "los datos deben coincidir con los enviados",
    async function () {

        expect(responseBody.id)
            .toBe(context.userId);

        expect(responseBody.email)
            .toBe(context.createdUser.email);

        expect(responseBody.name)
            .toBe(context.createdUser.name);

        expect(responseBody.status)
            .toBe(context.createdUser.status);

    }
);

When(
    "actualizo el email del usuario",
    async function () {

        context.updatedEmail =
            `updated_${Date.now()}@mail.com`;

        response =
            await GoRestTask.updateUser(
                context.userId,
                {
                    email:
                        context.updatedEmail
                }
            );

        responseBody =
            await response.json();

    }
);

Then(
    "el email debe actualizarse correctamente",
    async function () {

        expect(response.status())
            .toBe(200);

        expect(responseBody.email)
            .toBe(
                context.updatedEmail
            );

    }
);

When(
    "consulto nuevamente el usuario",
    async function () {

        response =
            await GoRestTask.getUser(
                context.userId
            );

        responseBody =
            await response.json();

    }
);

Then(
    "el cambio debe persistir",
    async function () {

        expect(responseBody.email)
            .toBe(
                context.updatedEmail
            );

    }
);

Given(
    "existe un usuario registrado",
    async function () {

        context.createdUser =
            generateUser();

        const response =
            await GoRestTask.createUser(
                context.createdUser
            );

        const body =
            await response.json();

        context.userId =
            body.id;

    }
);

When(
    "intento crear otro usuario con el mismo email",
    async function () {

        response =
            await GoRestTask.createUser({
                ...context.createdUser,
                name: "Duplicate User"
            });

    }
);

Then(
    "la api debe rechazar el registro",
    async function () {

        expect(response.status())
            .toBe(422);

    }
);


When(
    "consulto un usuario inexistente",
    async function () {

        response =
            await GoRestTask.getUser(
                99999999
            );

    }
);

Then(
    "la api debe responder 404",
    async function () {

        expect(response.status())
            .toBe(404);

    }
);