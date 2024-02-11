import axiosClient from '../utils/api';

export const loginUserApi = (payload) => {
  return axiosClient.post('/auth/login', payload, {
    params: { httpCookie: true },
  });
};

export const logoutUserApi = () => {
  return axiosClient.get('/auth/logout');
};

export const registerUserApi = (payload) => {
  return axiosClient.post('/auth/register', payload, {
    params: { httpCookie: true },
  });
};
