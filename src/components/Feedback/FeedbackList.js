import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteExistingFeedback, fetchFeedbacks } from '../../store/feedbackSlice';

const FeedbackList = () => {
  const dispatch = useDispatch();
  const { feedbacks, loading } = useSelector(state => state.feedback);
  const user = useSelector(state => state.auth.user);
  const users = useSelector(state => state.auth.users);

  // GET запрос при загрузке компонента
  useEffect(() => {
    dispatch(fetchFeedbacks());
  }, [dispatch]);

  // DELETE запрос
  const handleDelete = async (feedbackId) => {
    console.log('Trying to delete feedback ID:', feedbackId);
    console.log('Current user ID:', user?.id, 'Type:', typeof user?.id);
    console.log('Feedback user ID:', feedbacks.find(f=>f.id === feedbackId)?.userId,
  'Type:', typeof feedbacks.find(f=>f.id === feedbackId)?.userId);

    if (window.confirm('Удалить отзыв?')) {
      try {
        await dispatch(deleteExistingFeedback(feedbackId)).unwrap();
        alert('Отзыв удален!');
      } catch (error) {
        console.error('Delete error details:', error);
        alert('Ошибка при удалении отзыва: ' + error);
      }
    }
  };

  const getAuthorName = (authorId) => {
    const author = users.find(u => u.id === authorId);
    return author?.name || 'Неизвестный';
  };

  if (loading) {
    return <div className="loading">Загрузка отзывов...</div>;
  }

  return (
    <div className="feedback-list">
      <h3>Отзывы пользователей</h3>
      {feedbacks.length === 0 ? (
        <p>Пока нет отзывов</p>
      ) : (
        <div className="feedbacks">
          {feedbacks.map(feedback => (
            <div key={feedback.id} className="feedback-item">
              <div className="feedback-header">
                <div className="author-info">
                  <div className="author-avatar">
                    <div className="avatar-placeholder-small">
                      {getAuthorName(feedback.userId)?.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div>
                    <strong>{feedback.title}</strong>
                    <div className="author-name">{getAuthorName(feedback.userId)}</div>
                  </div>
                </div>
                <span className="rating">{'★'.repeat(feedback.rating)}</span>
              </div>
              <p>{feedback.text}</p>
              <div className="feedback-footer">
                <span>Дата: {feedback.date}</span>
                {user && user.id.toString() === feedback.userId.toString() && (
                  <button 
                    onClick={() => handleDelete(feedback.id)}
                    className="delete-btn"
                  >
                    Удалить
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;