import db from './connection.js';

const result = await db.soups.createCollection();

console.log(result);