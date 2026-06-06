Feature: GoRest User Lifecycle

    @smoke @e2e
    Scenario: Complete user lifecycle

        When creo un nuevo usuario en GoRest
        Then el usuario debe crearse correctamente

        When consulto el usuario creado
        Then los datos deben coincidir con los enviados

        When actualizo el email del usuario
        Then el email debe actualizarse correctamente

        When consulto nuevamente el usuario
        Then el cambio debe persistir

        When elimino el usuario
        Then el usuario debería eliminarse correctamente

        When intento consultar el usuario eliminado
        Then la API debería responder con error

    @regression
    Scenario: Prevent duplicate emails

        Given existe un usuario registrado
        When intento crear otro usuario con el mismo email
        Then la api debe rechazar el registro

    @negative
    Scenario: Get non existing user

        When consulto un usuario inexistente
        Then la api debe responder 404

    @smoke
    Scenario: Complete user lifecycle

        When creo un nuevo usuario en GoRest
        Then el usuario debe crearse correctamente

        When consulto el usuario creado
        Then los datos deben coincidir con los enviados

        When actualizo el email del usuario
        Then el email debe actualizarse correctamente

        When consulto nuevamente el usuario
        Then el cambio debe persistir

        When elimino el usuario
        Then el usuario debería eliminarse correctamente

        When intento consultar el usuario eliminado
        Then la API debería responder con error

    @regression
    Scenario: Prevent duplicate emails

        Given existe un usuario registrado
        When intento crear otro usuario con el mismo email
        Then la api debe rechazar el registro

    @negative
    Scenario: Get non existing user

        When consulto un usuario inexistente
        Then la api debe responder 404