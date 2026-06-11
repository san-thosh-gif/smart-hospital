require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const CallbackRequest = require('./models/CallbackRequest');
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/medaithon57', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

const FORM_DATA_DIR = path.join(__dirname, 'form-data');

const ensureFormDataDir = async () => {
  await fs.promises.mkdir(FORM_DATA_DIR, { recursive: true });
};

const appendFormEntry = async (formName, payload) => {
  await ensureFormDataDir();
  const filePath = path.join(FORM_DATA_DIR, `${formName}.json`);
  const stampedEntry = {
    ...payload,
    _storedAt: new Date().toISOString(),
  };

  try {
    const existing = await fs.promises.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(existing);
    parsed.push(stampedEntry);
    await fs.promises.writeFile(filePath, JSON.stringify(parsed, null, 2));
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.promises.writeFile(filePath, JSON.stringify([stampedEntry], null, 2));
    } else {
      throw error;
    }
  }
};

const SERP_API_BASE_URL = 'https://serpapi.com/search.json';
const fetchSerpData = async (query, extraParams = {}) => {
  const apiKey = process.env.SERP_API_KEY;
  if (!apiKey) {
    throw new Error('SERP_API_KEY is not configured');
  }

  const { data } = await axios.get(SERP_API_BASE_URL, {
    params: {
      engine: 'google',
      q: query,
      hl: 'en',
      gl: 'in',
      num: 8,
      ...extraParams,
      api_key: apiKey,
    },
    timeout: 10000,
  });

  return data;
};

const mapOrganicResults = (organicResults = [], limit = 5) =>
  organicResults.slice(0, limit).map((result) => ({
    title: result.title,
    link: result.link,
    displayedLink: result.displayed_link,
    snippet: result.snippet,
    date: result.date,
    position: result.position,
  }));

app.get('/api/disease-info', async (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  try {
    const data = await fetchSerpData(`${query} disease symptoms treatment causes diagnosis`, {
      num: 10,
    });
    const knowledgeGraph = data.knowledge_graph;
    const answerBox = data.answer_box;
    const organic = mapOrganicResults(data.organic_results, 3);
    const summary =
      knowledgeGraph?.description ||
      answerBox?.answer ||
      answerBox?.snippet ||
      organic[0]?.snippet ||
      'No details available at the moment.';

    res.json({
      query,
      title: knowledgeGraph?.title || organic[0]?.title || query,
      summary,
      source: knowledgeGraph?.source || organic[0]?.displayedLink || null,
      sourceUrl: knowledgeGraph?.source_url || organic[0]?.link || null,
      knowledgeGraph,
      answerBox,
      organic,
      relatedQuestions: data.related_questions || [],
    });
  } catch (error) {
    console.error('SerpAPI disease-info error:', error.message);
    const status = [401, 403].includes(error.response?.status) ? 502 : 500;
    res.status(status).json({ error: 'Failed to fetch disease info from search engine' });
  }
});

app.get('/api/serp-search', async (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Search term is required' });
  }

  try {
    const data = await fetchSerpData(q);
    res.json({
      query: q,
      organic: mapOrganicResults(data.organic_results, 6),
      topStories: data.top_stories || [],
      relatedQuestions: data.related_questions || [],
      knowledgeGraph: data.knowledge_graph || null,
    });
  } catch (error) {
    console.error('SerpAPI general search error:', error.message);
    const status = error.response?.status === 403 ? 502 : 500;
    res.status(status).json({ error: 'Failed to fetch search results from search engine' });
  }
});

app.post('/api/forms/:formName', async (req, res) => {
  const { formName } = req.params;
  if (!formName) {
    return res.status(400).json({ error: 'Form name is required' });
  }

  try {
    await appendFormEntry(formName, req.body || {});
    res.status(201).json({ message: 'Form data stored successfully' });
  } catch (error) {
    console.error('Failed to store form submission:', error.message);
    res.status(500).json({ error: 'Unable to persist form data' });
  }
});

// Example endpoint for laundry status
app.get('/api/laundry-status', (req, res) => {
  const { uhid } = req.query;
  const records = { UHID123: 'washed', UHID456: 'unwashed', UHID789: 'washed' };
  res.json({ status: records[uhid] || 'unwashed' });
});

// Callback request endpoint
app.post('/api/request-callback', async (req, res) => {
  try {
    const { name, mobile, otp } = req.body;
    const request = new CallbackRequest({ name, mobile, otp });
    await request.save();
    await appendFormEntry('request-callback', { name, mobile, otp });
    res.status(201).json({ message: 'Callback request submitted!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit request' });
  }
});

// Patient Follow-Up endpoint
const PatientFollowUp = require('./models/PatientFollowUp');

app.post('/api/patient-follow-up', async (req, res) => {
  try {
    const { uhid, diagnosis, severity, nextFollowUp } = req.body;
    const followUp = new PatientFollowUp({ uhid, diagnosis, severity, nextFollowUp });
    await followUp.save();
    await appendFormEntry('patient-follow-up', { uhid, diagnosis, severity, nextFollowUp });
    res.status(201).json({ message: 'Follow-up submitted for patient UHID ' + uhid });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit follow-up' });
  }
});
// View all callback requests
app.get('/api/request-callbacks', async (req, res) => {
  try {
    const requests = await CallbackRequest.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

app.listen(5000, () => console.log('Backend running on port 5000'));