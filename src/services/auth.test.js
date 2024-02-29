import axiosClient from '../utils/api';
import { loginUserApi, logoutUserApi, registerUserApi } from './auth';

jest.mock('../utils/api', () => ({
  get: jest.fn(),
  post: jest.fn(),
}));

describe('loginUserApi', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should call login api and get response', async () => {
    const payload = {
      username: 'test user',
    };
    axiosClient.post.mockResolvedValueOnce({ data: { username: 'testUser' } });
    const userProfile = await loginUserApi(payload);
    expect(axiosClient.post).toHaveBeenCalledWith('/auth/login', payload, {
      params: { httpCookie: true },
    });
    expect(userProfile).toEqual({ username: 'testUser' });
  });
});

describe('logoutUserApi', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should call logout api and get response', async () => {
    axiosClient.get.mockResolvedValueOnce({ data: { message: 'logged out' } });
    const userProfile = await logoutUserApi();
    expect(axiosClient.get).toHaveBeenCalledWith('/auth/logout');
    expect(userProfile).toEqual({ message: 'logged out' });
  });
});

describe('registerUserApi', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should call login api and get response', async () => {
    const payload = {
      username: 'test user',
    };
    axiosClient.post.mockResolvedValueOnce({ data: { username: 'testUser' } });
    const userProfile = await registerUserApi(payload);
    expect(axiosClient.post).toHaveBeenCalledWith('/auth/register', payload, {
      params: { httpCookie: true },
    });
    expect(userProfile).toEqual({ username: 'testUser' });
  });
});
