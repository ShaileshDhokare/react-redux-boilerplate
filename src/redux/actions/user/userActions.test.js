import {
  userProfile,
  userProfileSuccess,
  userProfileFail,
} from './userActions';
import {
  USER_PROFILE,
  USER_PROFILE_SUCCESS,
  USER_PROFILE_FAIL,
} from './userActionTypes';

describe('User Profile Actions', () => {
  it('should create an action to fetch user profile', () => {
    const expectedAction = {
      type: USER_PROFILE,
      payload: { userId: 123 },
    };
    expect(userProfile({ userId: 123 })).toEqual(expectedAction);
  });

  it('should create an action to handle successful user profile fetch', () => {
    const user = { id: 123, name: 'John Doe' };
    const expectedAction = {
      type: USER_PROFILE_SUCCESS,
      payload: user,
    };
    expect(userProfileSuccess(user)).toEqual(expectedAction);
  });

  it('should create an action to handle user profile fetch failure', () => {
    const error = 'Failed to fetch user profile';
    const expectedAction = {
      type: USER_PROFILE_FAIL,
      error,
    };
    expect(userProfileFail(error)).toEqual(expectedAction);
  });
});
