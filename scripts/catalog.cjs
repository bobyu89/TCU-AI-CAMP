const fs = require("node:fs");

// The same compiled catalog determines all download names, locales and page counts.
const source = fs.readFileSync("dist/learn/catalog.js", "utf8");
const courses = JSON.parse(source.replace(/^window\.TcuCourses = /, "").trim().replace(/;$/, ""));
const units = Object.assign({}, ...Object.values(courses).map(course => course.units));
module.exports = { courses, units };
