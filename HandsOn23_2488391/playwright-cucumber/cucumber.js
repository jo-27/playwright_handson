module.exports = {
  default: {
    require: [
      "steps/**/*.js",
      "hooks/**/*.js"
    ],
    paths: ["features/**/*.feature"],
    format: ["pretty"]
  }
};