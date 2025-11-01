import express from 'express';
import { queryOptimiser } from './agents/queryOptimiser.js';
import { webSearch } from './tools/webSearch.js';
import { contentCurator } from './agents/contentCurator.js';
import { answerSynthesizer } from './agents/answerSynthesizer.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/api/new-message', async (req, res) => {
  const query = req.body.query;

  if (!query) {
    return res.status(400).json({ error: 'Missing query in request body' });
  }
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

  res.json({ answer: finalAnswer });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
