import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';
import FloatingActionButton from '../components/FloatingActionButton';
import LoadingSpinner from '../components/LoadingSpinner';

function HomePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      const { error, data } = await getActiveNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    };

    fetchNotes();
  }, []);

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  const onSearchHandler = (keyword) => {
    setSearchParams(keyword ? { keyword } : {});
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <LocaleContext.Consumer>
      {(localeContext) => {
        const t = (key) => translations[localeContext.locale][key] || key;
        
        return (
          <>
            <SearchBar keyword={keyword} onSearch={onSearchHandler} />
            <h2>{t('activeNotes')}</h2>
            <NotesList notes={filteredNotes} emptyMessage={t('noNotes')} />
            <FloatingActionButton />
          </>
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default HomePage;