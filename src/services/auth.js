import axiosClient from '../utils/api';

export const loginUserApi = (payload) => {
  return axiosClient
    .post('/auth/login', payload, {
      params: { httpCookie: true },
    })
    .then((res) => res.data);
};

export const logoutUserApi = () => {
  return axiosClient.get('/auth/logout').then((res) => res.data);
};

export const registerUserApi = (payload) => {
  return axiosClient
    .post('/auth/register', payload, {
      params: { httpCookie: true },
    })
    .then((res) => res.data);
};
