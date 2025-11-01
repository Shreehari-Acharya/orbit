import { getJson } from "serpapi"
import dotenv from "dotenv";

dotenv.config();
export async function webSearch(query) {
  return new Promise((resolve, reject) => {
    getJson({
      engine: "google",
      api_key: process.env.SERPAPI_KEY,
      q: `${query}`,
    }, (json) => {
      // console.log(json["organic_results"]);
      const urls = json["organic_results"].map(item => ({ link: item.link }));
      // convert to array of 4 links
      const updatedUrls = urls.slice(0, 4);
      const urlStrings = updatedUrls.map(item => item.link);
      resolve(urlStrings);
    });
  });
}
