import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';

function ArchivedNotePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      const { error, data } = await getArchivedNotes();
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
            <h2>{t('archivedNotes')}</h2>
            <NotesList notes={filteredNotes} emptyMessage={t('emptyArchive')} />
          </>
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default ArchivedNotePage;