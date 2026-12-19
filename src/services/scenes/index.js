const { Scenes } = require("telegraf");

const addBookScene = require("./addBookScene");

const stage = new Scenes.Stage([

    addBookScene

]);

module.exports = stage;