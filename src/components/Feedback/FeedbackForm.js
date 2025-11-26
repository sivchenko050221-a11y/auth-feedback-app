import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { addNewFeedback } from '../../store/feedbackSlice';

const FeedbackForm = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const { loading } = useSelector(state => state.feedback);

  const { 
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = useCallback(async (data) => {
    try {
      const feedback = {
        ...data,
        author: user.name,
        userId: user.id,
      };
      
      await dispatch(addNewFeedback(feedback)).unwrap();
      reset();
      alert('Отзыв добавлен!');
    } catch (error) {
      alert('Ошибка при добавлении отзыва: ' + error);
    }
  }, [dispatch, user, reset]);

  return (
    <div className="feedback-form">
      <h3>Оставить отзыв</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Заголовок:</label>
          <input
            {...register('title', { 
              required: 'Заголовок обязателен',
              minLength: { value: 3, message: 'Минимум 3 символа' }
            })}
            disabled={loading}
          />
          {errors.title && <span className="error">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label>Оценка:</label>
          <select
            {...register('rating', { 
              required: 'Выберите оценку',
              min: 1,
              max: 5
            })}
            disabled={loading}
          >
            <option value="">Выберите оценку</option>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num} ★</option>
            ))}
          </select>
          {errors.rating && <span className="error">{errors.rating.message}</span>}
        </div>

        <div className="form-group">
          <label>Текст отзыва:</label>
          <textarea
            rows="4"
            {...register('text', { 
              required: 'Текст отзыва обязателен',
              minLength: { value: 10, message: 'Минимум 10 символов' }
            })}
            disabled={loading}
          />
          {errors.text && <span className="error">{errors.text.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={loading}
        >
          {loading ? 'Отправка...' : 'Отправить отзыв'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;