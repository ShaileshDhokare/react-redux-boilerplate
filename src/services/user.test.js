import axiosClient from '../utils/api';
import { userProfileApi } from './user';

jest.mock('../utils/api', () => ({
  get: jest.fn(),
}));

describe('userProfileApi', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('fetches user profile successfully', async () => {
    axiosClient.get.mockResolvedValueOnce({ data: { username: 'testUser' } });
    const userProfile = await userProfileApi();
    expect(axiosClient.get).toHaveBeenCalledWith('/profile');
    expect(userProfile).toEqual({ username: 'testUser' });
  });

  it('handles API error', async () => {
    const errorMessage = 'Failed to fetch user profile';
    axiosClient.get.mockImplementationOnce(() => {
      throw new Error(errorMessage);
    });

    await expect(() => userProfileApi()).toThrow(errorMessage);

    expect(axiosClient.get).toHaveBeenCalledWith('/profile');
  });
});
