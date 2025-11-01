import { getJson } from "serpapi"
import dotenv from "dotenv";

dotenv.config();

function webSearch(){
    getJson({
  engine: "google",
  api_key: process.env.SERPAPI_KEY,
  q: "what is coffee",
  location: "Austin, Texas",
}, (json) => {
  console.log(json["organic_results"]);
});
}

webSearch();