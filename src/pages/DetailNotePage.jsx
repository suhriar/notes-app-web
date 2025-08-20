import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/api';
import { showFormattedDate } from '../utils';
import { FiTrash2, FiArchive, FiArrowLeft } from 'react-icons/fi';
import parser from 'html-react-parser';
import LoadingSpinner from '../components/LoadingSpinner';
import NotFoundPage from './NotFoundPage';

function DetailNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      const { error, data } = await getNote(id);
      if (!error) {
        setNote(data);
      } else {
        setNote(undefined);
      }
      setLoading(false);
    };

    fetchNote();
  }, [id]);

  const onDeleteHandler = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      const { error } = await deleteNote(id);
      if (!error) {
        navigate('/');
      }
    }
  };

  const onArchiveHandler = async () => {
    if (note.archived) {
      const { error } = await unarchiveNote(id);
      if (!error) {
        navigate('/');
      }
    } else {
      const { error } = await archiveNote(id);
      if (!error) {
        navigate('/');
      }
    }
  };

  const onBackHandler = () => {
    navigate(-1);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (note === undefined) {
    return <NotFoundPage />;
  }

  return (
    <div className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">
        {note.body ? parser(note.body) : note.body}
      </div>
      <div className="detail-page__action">
        <button className="action" onClick={onBackHandler}>
          <FiArrowLeft />
        </button>
        <button className="action" onClick={onArchiveHandler}>
          <FiArchive />
        </button>
        <button className="action" onClick={onDeleteHandler}>
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
}

export default DetailNotePage;