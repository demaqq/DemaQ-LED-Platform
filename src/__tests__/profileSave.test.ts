import { describe, expect, it } from 'vitest';
import { contactFromProfile, saveProfileRemote } from '../lib/profileSave';

describe('saveProfileRemote', () => {
  it('reports saved when the database confirms the write', async () => {
    await expect(saveProfileRemote(async () => undefined, 50)).resolves.toBe('saved');
  });

  it('reports failed when the database refuses the write', async () => {
    await expect(saveProfileRemote(() => Promise.reject(new Error('permission-denied')), 50)).resolves.toBe('failed');
  });

  it('does not hang while offline: a write with no answer is reported as pending', async () => {
    const started = Date.now();
    await expect(saveProfileRemote(() => new Promise(() => {}), 30)).resolves.toBe('pending');
    expect(Date.now() - started).toBeLessThan(1000);
  });

  it('reports failed when the refusal comes before the time limit', async () => {
    const late = () => new Promise((_, reject) => setTimeout(() => reject(new Error('denied')), 5));
    await expect(saveProfileRemote(late, 200)).resolves.toBe('failed');
  });
});

describe('contactFromProfile', () => {
  it('maps the saved profile to the quote form contact boxes', () => {
    const saved = JSON.stringify({ fullName: ' Abebe Kebede ', company: 'ሰላም ሆቴል', phone: '+251 911 000000', email: 'a@example.et', installationAddress: 'Bole, Addis Ababa', tinNumber: '123' });
    expect(contactFromProfile(saved)).toEqual({ clientName: 'Abebe Kebede', company: 'ሰላም ሆቴል', phone: '+251 911 000000', email: 'a@example.et', projectLocation: 'Bole, Addis Ababa' });
  });

  it('returns null for nothing, junk or an empty profile', () => {
    expect(contactFromProfile(null)).toBeNull();
    expect(contactFromProfile('{not json')).toBeNull();
    expect(contactFromProfile('"text"')).toBeNull();
    expect(contactFromProfile(JSON.stringify({ fullName: '  ', phone: 42 }))).toBeNull();
  });

  it('keeps values inside the limits the database accepts', () => {
    const contact = contactFromProfile(JSON.stringify({ fullName: 'x'.repeat(500), phone: '9'.repeat(100) }));
    expect(contact?.clientName).toHaveLength(120);
    expect(contact?.phone).toHaveLength(40);
  });
});
