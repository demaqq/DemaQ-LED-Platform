import { describe, expect, it } from 'vitest';
import { parseAdminCommand } from '../lib/adminCommands';
import { normalizeCaseNotesDraft } from '../../server/caseNotes';

describe('admin command bar', () => {
  it('turns blog commands into a topic and category', () => {
    expect(parseAdminCommand('blog: thermal design of GOB modules')).toEqual({ kind: 'blog', topic: 'thermal design of GOB modules', category: 'Technical' });
    expect(parseAdminCommand('write a buyer guide about P10 sign modules')).toMatchObject({ kind: 'blog', topic: 'P10 sign modules', category: 'Buyer Guide' });
    expect(parseAdminCommand('/blog outdoor LED market trends in 2026')).toMatchObject({ kind: 'blog', category: 'Industry News' });
    expect(parseAdminCommand('blog: hi')).toMatchObject({ kind: 'help' });
  });

  it('sends case-study notes to the notes drafter', () => {
    const notes = 'Bole church, 6 m x 3 m P2.5 GOB, NovaStar VX600';
    expect(parseAdminCommand(`case study: ${notes}`)).toEqual({ kind: 'case', notes });
    expect(parseAdminCommand(`write a case study from these notes: ${notes}`)).toEqual({ kind: 'case', notes });
    expect(parseAdminCommand('case study:')).toMatchObject({ kind: 'help' });
  });

  it('opens editors and tabs', () => {
    expect(parseAdminCommand('new blog')).toEqual({ kind: 'new-blog' });
    expect(parseAdminCommand('new case study')).toEqual({ kind: 'new-case' });
    expect(parseAdminCommand('open rfqs')).toEqual({ kind: 'open', tab: 'rfqs' });
    expect(parseAdminCommand('go to case studies')).toEqual({ kind: 'open', tab: 'case_studies' });
    expect(parseAdminCommand('delete everything')).toMatchObject({ kind: 'help' });
  });
});

describe('case-study notes drafter', () => {
  const notes = 'St. Mary church in Bole, Addis Ababa. 6 m x 3 m P2.5 GOB wall with NovaStar VX600. Replaced two projectors. Viewing distance improved: 20 m clear view.';

  it('keeps facts from the notes and blanks what is missing', () => {
    const draft = normalizeCaseNotesDraft({
      projectName: 'St. Mary church LED wall',
      location: 'Bole, Addis Ababa',
      pitch: 'P2.5',
      screenDimensions: '6 m x 3 m',
      client: '',
      solution: 'Installed a 6 m x 3 m P2.5 GOB wall driven by a NovaStar VX600.',
      metrics: [{ label: 'Clear view', value: '20 m' }],
      technologies: ['GOB', 'NovaStar VX600']
    }, notes);
    expect(draft).toMatchObject({ projectName: 'St. Mary church LED wall', pitch: 'P2.5', screenDimensions: '6 m x 3 m', client: '' });
    expect(draft.metrics).toEqual([{ label: 'Clear view', value: '20 m' }]);
    expect(draft.missing).toEqual(expect.arrayContaining(['client', 'resolution', 'metrics']));
  });

  it('drops fields with numbers that are not in the notes', () => {
    const draft = normalizeCaseNotesDraft({
      resolution: '2400 x 1200 px',
      challenge: 'Attendance grew 40% after the install.',
      metrics: [{ label: 'Energy saving', value: '35%' }, { label: 'Uptime', value: 'excellent' }],
      technologies: ['1000 nit modules']
    }, notes);
    expect(draft.resolution).toBe('');
    expect(draft.challenge).toBe('');
    expect(draft.metrics).toEqual([]);
    expect(draft.technologies).toEqual([]);
  });

  it('survives malformed model output', () => {
    expect(normalizeCaseNotesDraft(null, notes).missing).toContain('projectName');
    expect(normalizeCaseNotesDraft({ metrics: 'x', technologies: 5 }, notes).metrics).toEqual([]);
  });
});
