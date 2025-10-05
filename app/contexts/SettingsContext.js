
import React, { createContext, useContext, useReducer } from 'react';

const Ctx = createContext(null);

function reducer(state, action){
  switch(action.type){
    case 'theme': return { ...state, theme: action.value };
    default: return state;
  }
}

export function SettingsProvider({ children }){
  const [state, dispatch] = useReducer(reducer, { theme:'light' });
  const toggleTheme = ()=> dispatch({ type:'theme', value: state.theme==='light' ? 'dark' : 'light' });
  return <Ctx.Provider value={{ ...state, toggleTheme }}>{children}</Ctx.Provider>
}

export function useSettings(){ const v = useContext(Ctx); if(!v) throw new Error('useSettings must be used within SettingsProvider'); return v; }
