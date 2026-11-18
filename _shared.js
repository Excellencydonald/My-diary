const { getStore } = require('@netlify/blobs');
function json(statusCode, data) { return { statusCode, headers: {'content-type':'application/json'}, body: JSON.stringify(data) }; }
function store() { return getStore('my-diary-starter'); }
module.exports = { json, store };
