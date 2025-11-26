const API_URL = 'http://localhost:3001';

export const authService = {
  // GET - получить всех пользователей
  getUsers: async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) throw new Error('Ошибка получения пользователей');
    return await response.json();
  },

  // POST - регистрация пользователя
  register: async (userData) => {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...userData,
        id: Date.now(),
        registeredAt: new Date().toISOString()
      }),
    });
    if (!response.ok) throw new Error('Ошибка регистрации');
    return await response.json();
  },

  // GET - найти пользователя по логину/email (имитация логина)
  findUser: async (login, password) => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) throw new Error('Ошибка сервера');
    
    const users = await response.json();
    const user = users.find(u => 
      (u.email === login || u.username === login) && u.password === password
    );
    
    if (!user) throw new Error('Неверный логин/email или пароль');
    return user;
  },

  // PUT - обновить профиль пользователя
  updateProfile: async (userId, userData) => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...userData,
        updatedAt: new Date().toISOString()
      }),
    });
    if (!response.ok) throw new Error('Ошибка обновления профиля');
    return await response.json();
  }
};