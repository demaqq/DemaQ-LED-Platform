import { describe, expect, it, vi } from 'vitest';
import { createRetrySafeSubmit } from '../lib/retrySafeSubmit';

const tick = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('createRetrySafeSubmit', () => {
  it('makes a retry wait for the timed-out write instead of writing again', async () => {
    const submit = createRetrySafeSubmit<string>(20, 'Test');
    let commit!: (id: string) => void;
    const write = vi.fn(() => new Promise<string>((resolve) => { commit = resolve; }));
    await expect(submit('a', write)).rejects.toThrow(/timed out/);
    commit('first');
    await tick(5);
    await expect(submit('a', write)).resolves.toBe('first');
    expect(write).toHaveBeenCalledTimes(1);
  });

  it('does not let a timed-out request block a different one', async () => {
    const submit = createRetrySafeSubmit<string>(20, 'Test');
    await expect(submit('a', () => new Promise<string>(() => {}))).rejects.toThrow(/timed out/);
    await expect(submit('b', async () => 'second')).resolves.toBe('second');
  });

  it('writes again after a refused write, and for a repeat after success', async () => {
    const submit = createRetrySafeSubmit<string>(20, 'Test');
    const write = vi.fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('permission-denied'))
      .mockResolvedValueOnce('one')
      .mockResolvedValueOnce('two');
    await expect(submit('a', write)).rejects.toThrow('permission-denied');
    await expect(submit('a', write)).resolves.toBe('one');
    await expect(submit('a', write)).resolves.toBe('two');
  });
});
