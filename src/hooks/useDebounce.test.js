import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

jest.useFakeTimers();

describe('useDebounce hook', () => {
  it('returns initial value immediately', () => {
    const initialValue = 'initial';
    const { result } = renderHook(() => useDebounce(initialValue));

    expect(result.current).toBe(initialValue);
  });

  it('updates debounced value after delay', () => {
    const delay = 500;
    const initialValue = 'initial';
    const updatedValue = 'updated';

    const { result } = renderHook(() => useDebounce(initialValue, delay));

    act(() => {
      result.current = updatedValue;
    });

    jest.advanceTimersByTime(delay);

    expect(result.current).toBe(updatedValue);
  });
});
