// contexts/NewsContext.js
import React, { createContext, useReducer, useContext } from 'react';
import NewsAPI from '../services/newsApi';
import RSS from '../services/rssParser';

const Ctx = createContext(null);

const initial = { articles: [], loading: false, selectedCategory: 'general' };

function reducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: action.value };
    case 'setArticles':
      return { ...state, articles: action.articles };
    case 'setCategory':
      return { ...state, selectedCategory: action.category };
    default:
      return state;
  }
}

export function NewsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const setCategory = (cat) => dispatch({ type: 'setCategory', category: cat });

  const loadArticles = async (force = false) => {
    dispatch({ type: 'loading', value: true });
    try {
      const [fromApi, fromRss] = await Promise.all([
        NewsAPI.getTopHeadlines(state.selectedCategory),
        RSS.fetchAll(),
      ]);
      // Both sources must have source as string and id as string
      const all = [...fromApi, ...fromRss]
        .filter((x) => x && x.title)
        .sort((x, y) => new Date(y.publishedAt) - new Date(x.publishedAt));
      dispatch({ type: 'setArticles', articles: all });
    } finally {
      dispatch({ type: 'loading', value: false });
    }
  };

  const search = async (q) => {
    const a = await NewsAPI.search(q);
    return a.filter((x) => x && x.title);
  };

  return (
    <Ctx.Provider value={{ state, loadArticles, setCategory, search }}>
      {children}
    </Ctx.Provider>
  );
}

export function useNews() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useNews must be used within NewsProvider');
  return ctx;
}
