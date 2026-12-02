const { copyFileSync } = require("node:fs");
const { resolve } = require("node:path");

const root = resolve(__dirname, "..");
// Экспорт Claude уже содержит обе версии виджета, шрифты и скрипты.
copyFileSync(resolve(root, "prototype/index.html"), resolve(root, "KINOPLAN-PROTOTYPE.html"));
