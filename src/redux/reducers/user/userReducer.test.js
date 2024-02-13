import userReducer from './userReducer';
import {
  USER_PROFILE,
  USER_PROFILE_FAIL,
  USER_PROFILE_SUCCESS,
} from '../../actions/user/userActionTypes';

describe('user reducer', () => {
  const initialState = {
    userProfile: { isLoading: false, data: null, error: null },
  };

  it('should return the initial state', () => {
    expect(userReducer(undefined, {})).toEqual(initialState);
  });

  it('should handle USER_PROFILE', () => {
    const action = { type: USER_PROFILE };
    const expectedState = {
      userProfile: { isLoading: true, data: null, error: null },
    };
    expect(userReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_PROFILE_SUCCESS', () => {
    const user = { id: 1, name: 'John Doe' };
    const action = { type: USER_PROFILE_SUCCESS, payload: user };
    const expectedState = {
      userProfile: { isLoading: false, data: user, error: null },
    };
    expect(userReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_PROFILE_FAIL', () => {
    const error = 'Failed to fetch user profile';
    const action = { type: USER_PROFILE_FAIL, error };
    const expectedState = {
      userProfile: { isLoading: false, data: null, error },
    };
    expect(userReducer(initialState, action)).toEqual(expectedState);
  });
});
