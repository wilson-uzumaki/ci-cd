const js = require('@eslint//js')
module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        console: "readonly"
      }
    },

    rules: {
      semi: "off",
      "no-unused-vars": "warn",
      "no-console": "off"
    }
  }
]