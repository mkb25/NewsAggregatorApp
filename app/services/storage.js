
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = { BOOKMARKS:'bookmarks', ARTICLES_CACHE:'articles_cache', USER_PREFERENCES:'user_preferences', RSS_SOURCES:'rss_sources', SEARCH_HISTORY:'search_history' };

async function getBookmarks(){ const v = await AsyncStorage.getItem(KEYS.BOOKMARKS); return v? JSON.parse(v):[]; }
async function saveBookmark(article){ const arr = await getBookmarks(); if(arr.find(b=> b.id===article.id)) return false; arr.unshift({ ...article, bookmarkedAt: Date.now() }); await AsyncStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(arr)); return true; }
async function removeBookmark(id){ const arr = await getBookmarks(); const next = arr.filter(b=> b.id!==id); await AsyncStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(next)); return true; }
async function isBookmarked(id){ const arr = await getBookmarks(); return arr.some(b=> b.id===id); }

export default { getBookmarks, saveBookmark, removeBookmark, isBookmarked };
