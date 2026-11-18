const { json } = require('./_shared');
exports.handler = async () => json(501, { error: 'Cloud entries API is not implemented for secure production use yet.' });
