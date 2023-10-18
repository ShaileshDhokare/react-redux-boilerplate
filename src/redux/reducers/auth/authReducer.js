import {
  USER_LOGIN,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
} from '../../actions/auth/actionTypes';

const initialState = {
  user: { isloading: false, data: null, error: null },
  isAuthenticated: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case USER_LOGIN:
      return {
        ...state,
        user: { isloading: true, data: null, error: null },
      };
    case USER_LOGIN_SUCCESS:
      return {
        ...state,
        user: { isloading: false, data: action.payload, error: null },
        isAuthenticated: true,
      };
    case USER_LOGIN_FAIL:
      return {
        ...state,
        user: { isloading: false, data: null, error: action.error },
      };

    default:
      return state;
  }
}
