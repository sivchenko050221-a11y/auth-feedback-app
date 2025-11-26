const API_URL = 'http://localhost:3001';

export const feedbackService = {
  // GET - получить все отзывы
  getFeedbacks: async () => {
    const response = await fetch(`${API_URL}/feedbacks`);
    if (!response.ok) throw new Error('Ошибка получения отзывов');
    return await response.json();
  },

  // POST - создать отзыв
  addFeedback: async (feedbackData) => {
    const response = await fetch(`${API_URL}/feedbacks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...feedbackData,
        id: Date.now(),
        date: new Date().toLocaleDateString()
      }),
    });
    if (!response.ok) throw new Error('Ошибка создания отзыва');
    return await response.json();
  },

  // DELETE - удалить отзыв
  deleteFeedback: async (feedbackId) => {
    const response = await fetch(`${API_URL}/feedbacks/${feedbackId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Ошибка удаления отзыва');
    return feedbackId;
  }
};