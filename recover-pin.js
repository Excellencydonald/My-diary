const { json } = require('./_shared');
exports.handler = async () => json(501, { error: 'PIN recovery API is not implemented for secure production use yet.' });
