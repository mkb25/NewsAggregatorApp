
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import Storage from '../services/storage';

const Ctx = createContext(null);

function reducer(state, action){
  switch(action.type){
    case 'load': return { ...state, bookmarks: action.items, loading:false };
    case 'add': return { ...state, bookmarks: [action.item, ...state.bookmarks] };
    case 'remove': return { ...state, bookmarks: state.bookmarks.filter(b=> b.id!==action.id) };
    case 'loading': return { ...state, loading: action.value };
    default: return state;
  }
}

export function BookmarkProvider({ children }){
  const [state, dispatch] = useReducer(reducer, { bookmarks: [], loading: true });
  useEffect(()=>{ (async()=>{ dispatch({type:'loading', value:true}); const items = await Storage.getBookmarks(); dispatch({ type:'load', items }); })(); },[]);

  const add = async(article)=>{ const ok = await Storage.saveBookmark(article); if(ok) dispatch({ type:'add', item: { ...article, bookmarkedAt: Date.now() } }); return ok; };
  const remove = async(id)=>{ const ok = await Storage.removeBookmark(id); if(ok) dispatch({ type:'remove', id }); return ok; };
  const isBookmarked = (id)=> state.bookmarks.some(b=> b.id===id);
  const toggleBookmark = async (article)=> isBookmarked(article.id) ? remove(article.id) : add(article);

  return <Ctx.Provider value={{ ...state, addBookmark:add, removeBookmark:remove, toggleBookmark, isBookmarked }}>{children}</Ctx.Provider>
}

export function useBookmarks(){ const v = useContext(Ctx); if(!v) throw new Error('useBookmarks must be used within BookmarkProvider'); return v; }
