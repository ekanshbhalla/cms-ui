import React, { createContext, useState } from 'react';

export const ContentContext = createContext();

export const ContentProvider = ({ children }) => {
  const [articles, setArticles] = useState([
    { id: 1, title: 'Introduction to React SPA', body: 'Single Page Applications load once and dynamically update the DOM...', status: 'published', lastSaved: '2026-02-27T10:00:00' },
    { id: 2, title: 'Mastering Standard CSS', body: 'Using standard CSS proves your fundamental understanding of layout architectures...', status: 'draft', lastSaved: '2026-02-27T11:30:00' },
  ]);

  const saveArticle = (articleData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (articleData.id) {
          setArticles(articles.map(a => a.id === articleData.id ? { ...articleData, lastSaved: new Date().toISOString() } : a));
        } else {
          setArticles([...articles, { ...articleData, id: Date.now(), lastSaved: new Date().toISOString() }]);
        }
        resolve({ success: true });
      }, 1200);
    });
  };

  return (
    <ContentContext.Provider value={{ articles, saveArticle }}>
      {children}
    </ContentContext.Provider>
  );
};