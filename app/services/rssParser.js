
import * as rssParser from 'react-native-rss-parser';

const SOURCES = [
  { id:'bbc', name:'BBC News', url:'http://feeds.bbci.co.uk/news/rss.xml', category:'general' },
  { id:'cnn', name:'CNN', url:'http://rss.cnn.com/rss/edition.rss', category:'general' },
  { id:'techcrunch', name:'TechCrunch', url:'https://feeds.feedburner.com/TechCrunch', category:'technology' },
  { id:'reuters', name:'Reuters', url:'https://www.reutersagency.com/feed/?best-topics=business-finance&post_type=best', category:'business' },
];

function extractImage(html){ if(!html) return null; const m = html.match(/<img[^>]+src="([^">]+)"/); return m? m[1] : null; }

async function parse(url){
  const res = await fetch(url); const txt = await res.text(); const rss = await rssParser.parse(txt);
  return rss.items.map((it,idx)=> ({ id: it.id||it.link||idx, title: it.title, description: it.description, content: it.content || it.description, publishedAt: it.published, source: rss.title, url: it.link, urlToImage: extractImage(it.content||it.description), author: it.authors?.[0]?.name || 'Unknown' }));
}

async function fetchAll(){
  const all = [];
  for(const s of SOURCES){ try{ const items = await parse(s.url); all.push(...items.map(x=> ({ ...x, category: s.category }))); }catch(e){ console.warn('RSS error', s.url, e.message); } }
  return all.sort((a,b)=> new Date(b.publishedAt) - new Date(a.publishedAt));
}

export default { fetchAll };
