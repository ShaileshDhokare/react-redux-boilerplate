import {
  USER_PROFILE,
  USER_PROFILE_FAIL,
  USER_PROFILE_SUCCESS,
} from '../../actions/user/userActionsTypes';

const initialState = {
  userProfile: { isLoading: false, data: null, error: null },
};

export default function (state = initialState, action) {
  switch (action.type) {
    case USER_PROFILE:
      return {
        ...state,
        userProfile: { isLoading: true, data: null, error: null },
      };
    case USER_PROFILE_SUCCESS:
      return {
        ...state,
        userProfile: { isLoading: false, data: action.payload, error: null },
      };
    case USER_PROFILE_FAIL:
      return {
        ...state,
        userProfile: { isLoading: false, data: null, error: action.error },
      };

    default:
      return state;
  }
}
