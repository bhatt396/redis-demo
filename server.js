import express from "express";
import axios from "axios";
import redis from "./client.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", async(req, res) => {

const cacheResults = await redis.get("todos");  //here we are trying to get the cached results from redis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               

if (cacheResults) {
    console.log("Serving from cache");
    return res.json(JSON.parse(cacheResults));
}

console.log("Fetching from API");   





const response = await axios.get(`${process.env.API_URL}/todos`);
await redis.set("todos", JSON.stringify(response.data));
await redis.expire("todos", parseInt(process.env.CACHE_TTL) || 60); //setting ttl of 60 seconds


res.json(response.data);






//we can set ttl also using EX parameter like below


    
});  //if we simply do this it give around 30-40 ms latency 
//because every time it fetches from external API

//To reduce latency we can use caching mechanism like Redis or in-memory caching                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
//Here is an example using in-memory caching


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
