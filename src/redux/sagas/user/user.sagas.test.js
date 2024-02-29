import { call, put, takeLatest } from 'redux-saga/effects';
import userSaga, { userProfile } from './user.sagas';
import { USER_PROFILE } from '../../actions/user/userActionTypes';
import {
  userProfileFail,
  userProfileSuccess,
} from '../../actions/user/userActions';
import { userLoginSuccess } from '../../actions/auth/authActions';
import { userProfileApi } from '../../../services/user';

describe('userSaga', () => {
  it('should call saga functions based on actions', () => {
    const iterator = userSaga();
    expect(iterator.next().value).toEqual(
      takeLatest(USER_PROFILE, userProfile)
    );
  });

  it('should call api and dispatch success action', () => {
    const userProfileData = { id: 123, name: 'John Doe' };
    const iteratorUserProfile = userProfile();

    expect(iteratorUserProfile.next().value).toEqual(call(userProfileApi));
    expect(iteratorUserProfile.next({ data: userProfileData }).value).toEqual(
      put(userProfileSuccess(userProfileData))
    );
    expect(iteratorUserProfile.next().value).toEqual(
      put(userLoginSuccess(userProfileData))
    );
    expect(iteratorUserProfile.next().done).toBe(true);
  });

  it('should handle api errors and dispatch fail action', () => {
    const error = new Error('Failed to fetch user profile');
    const iteratorUserProfile = userProfile();

    expect(iteratorUserProfile.next().value).toEqual(call(userProfileApi));
    expect(iteratorUserProfile.throw(error).value).toEqual(
      put(userProfileFail(error?.response?.data))
    );
    expect(iteratorUserProfile.next().done).toBe(true);
  });
});
