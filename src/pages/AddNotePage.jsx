import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/api';
import NotesInput from '../components/NotesInput';

function AddNotePage() {
  const navigate = useNavigate();

  const onAddNoteHandler = async ({ title, body }) => {
    if (!title.trim()) {
      alert('Title is required');
      return;
    }

    const { error } = await addNote({ title, body });
    if (!error) {
      navigate('/');
    }
  };

  return <NotesInput addNote={onAddNoteHandler} />;
}

export default AddNotePage;