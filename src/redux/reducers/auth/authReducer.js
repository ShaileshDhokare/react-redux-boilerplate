import {
  USER_LOGIN,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT_SUCCESS,
  USER_LOGOUT_FAIL,
} from '../../actions/auth/actionTypes';

const initialState = {
  user: { isLoading: false, data: null, error: null },
  isAuthenticated: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case USER_LOGIN:
      return {
        ...state,
        user: { isLoading: true, data: null, error: null },
      };
    case USER_LOGIN_SUCCESS:
      return {
        ...state,
        user: { isLoading: false, data: action.payload, error: null },
        isAuthenticated: true,
      };
    case USER_LOGIN_FAIL:
      return {
        ...state,
        user: { isLoading: false, data: null, error: action.error },
      };

    case USER_LOGOUT_SUCCESS:
      return {
        ...state,
        user: { isLoading: false, data: null, error: null },
        isAuthenticated: false,
      };
    case USER_LOGOUT_FAIL:
      return {
        ...state,
        user: { isLoading: false, data: null, error: action.error },
      };

    default:
      return state;
  }
}
