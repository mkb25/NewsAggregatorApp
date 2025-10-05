// services/newsApi.js
import axios from 'axios';

const API_KEY = '8f4e2d87a2ab4630b81f6c99f70e282a';
const BASE_URL = 'https://newsapi.org/v2';

const client = axios.create({
  baseURL: BASE_URL,
  params: { apiKey: API_KEY },
});

const mapArticle = (a, category) => ({
  id: String(a.url || a.title || Math.random().toString(36).slice(2)),
  title: a.title ?? '',
  description: a.description ?? '',
  content: a.content ?? '',
  // Normalize source to a string for safe <Text> rendering
  source: a?.source?.name || 'NewsAPI',
  publishedAt: a.publishedAt || new Date().toISOString(),
  urlToImage: a.urlToImage || null,
  author: a.author || 'Unknown',
  url: a.url || '',
  category,
});

async function getTopHeadlines(category = 'general', page = 1) {
  try {
    const { data } = await client.get('/top-headlines', {
      params: { category, country: 'us', page, pageSize: 20 },
    });
    return (data?.articles ?? []).map((a) => mapArticle(a, category));
  } catch (e) {
    console.warn('NewsAPI getTopHeadlines error', e?.response?.data || e.message);
    return [];
  }
}

async function search(q, page = 1) {
  try {
    const { data } = await client.get('/everything', {
      params: { q, page, pageSize: 20, sortBy: 'popularity' },
    });
    return (data?.articles ?? []).map((a) => mapArticle(a, undefined));
  } catch (e) {
    console.warn('NewsAPI search error', e?.response?.data || e.message);
    return [];
  }
}

export default { getTopHeadlines, search };
