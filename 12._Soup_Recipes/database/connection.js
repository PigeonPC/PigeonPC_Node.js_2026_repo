import { MongoClient } from 'mongodb';

const url = "mongodb://localhost:27017";

const client = new MongoClient(url); // Opretter klient, instansierer objekt

const dbName = "soup_recipes";

await client.connect(); // Opretter forbindelsen

const db = client.db(dbName); // Fat i databasen

export default {
    
    brands: db.collection('brands'),
    soups: db.collection('soups')
}