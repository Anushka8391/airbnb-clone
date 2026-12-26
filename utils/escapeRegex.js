// Treat user input as literal text inside a regular expression.
module.exports = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
