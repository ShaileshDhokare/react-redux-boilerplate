import axiosClient from '../../utils/api';

export const userProfileApi = () => {
  return axiosClient.get('/profile').then((res) => res.data);
};
