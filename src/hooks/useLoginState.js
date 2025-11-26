import { useSelector } from 'react-redux';

export const useLoginState = () => {
  //state.auth — это раздел состояния, отвечающий за аутентификацию
  // state.auth.isLoggedIn — конкретное поле, хранящее true/false (залогинен ли пользователь)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
  return isLoggedIn;
};