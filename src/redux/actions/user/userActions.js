import {
  USER_PROFILE,
  USER_PROFILE_FAIL,
  USER_PROFILE_SUCCESS,
} from './userActionTypes';

export const userProfile = () => {
  return {
    type: USER_PROFILE,
  };
};

export const userProfileSuccess = (user) => {
  return {
    type: USER_PROFILE_SUCCESS,
    payload: user,
  };
};

export const userProfileFail = (error) => {
  return {
    type: USER_PROFILE_FAIL,
    error,
  };
};
