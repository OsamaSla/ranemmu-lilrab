import { describe, it, expect } from 'vitest';
import { hymnIdFor, bookFromId } from './types';

describe('types.ts — hymnIdFor / bookFromId', () => {
  it('hymnIdFor generates correct prefixed IDs', () => {
    expect(hymnIdFor('main', 1)).toBe('h0001');
    expect(hymnIdFor('main', 403)).toBe('h0403');
    expect(hymnIdFor('taranim', 1)).toBe('tr0001');
    expect(hymnIdFor('taranim', 403)).toBe('tr0403');
    expect(hymnIdFor('book3', 1)).toBe('b30001');
    expect(hymnIdFor('book3', 403)).toBe('b30403');
  });

  it('bookFromId extracts book from prefixed IDs', () => {
    expect(bookFromId('h0001')).toBe('main');
    expect(bookFromId('h0403')).toBe('main');
    expect(bookFromId('tr0001')).toBe('taranim');
    expect(bookFromId('tr0403')).toBe('taranim');
    expect(bookFromId('b30001')).toBe('book3');
    expect(bookFromId('b30403')).toBe('book3');
    // Legacy fallback
    expect(bookFromId('0001')).toBe('main');
  });
});
