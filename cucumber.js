module.exports = {
  default: {
    requireModule: [],
    require: ["features/step_definitions/**/*.js", "features/support/**/*.js"],
    format: ["progress-bar"],
    parallel: 1,
    publishQuiet: true
  }
};
