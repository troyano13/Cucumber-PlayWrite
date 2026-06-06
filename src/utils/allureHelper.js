/*
 * Autor: Alexandra Tr.
 * Fecha: 2026-06-20
 * Descripción: contiene funciones para poder ser llamado en los paso y se genere el el screen
 * */
const { AllureRuntime, AllureStep, Status } = require("allure-js-commons");

const allureRuntime = new AllureRuntime({ resultsDir: "allure-results" });

function startStep(name) {
  const step = new AllureStep(name);
  return step;
}

function writeStepResult(name, status = Status.PASSED) {
  const step = startStep(name);
  step.status = status;
  step.endStep();
}

module.exports = {
  allureRuntime,
  startStep,
  writeStepResult,
};
