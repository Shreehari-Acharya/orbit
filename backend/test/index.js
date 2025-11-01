import { queryOptimiser } from '../agents/queryOptimiser.js';
import { webSearch } from '../tools/webSearch.js';
import { contentCurator } from '../agents/contentCurator.js';
import { answerSynthesizer } from '../agents/answerSynthesizer.js';

async function main(){
    const query = "When is family man season 3 coming?";
      const optimisedQuery = await queryOptimiser(query);
      console.log("Optimised Query:", optimisedQuery);
      const urls = await webSearch(optimisedQuery);
      console.log("Search URLs:", urls);
      if(!urls || urls.length === 0){
        console.log("No URLs found from web search.");
        return;
      }
      const curatedContent = await contentCurator(urls);
        console.log("Curated Content:", curatedContent);
      const finalAnswer = await answerSynthesizer(query, curatedContent);
      console.log(finalAnswer);
}

main();