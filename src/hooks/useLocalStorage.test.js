import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage hook', () => {
  const value = { user: 'Test User' };
  const key = 'user';

  it('should set value in local storage', () => {
    const { result } = renderHook(() => useLocalStorage(key));

    act(() => {
      result.current.setItem(value);
    });

    expect(result.current.getItem()).toEqual(value);

    act(() => {
      result.current.removeItem();
    });

    expect(result.current.getItem()).toBe(undefined);
  });
});
