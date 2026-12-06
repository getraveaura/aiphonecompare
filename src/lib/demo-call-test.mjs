// The 5 December 2026 public demo-line round. Card ids match the anchors
// on /demo-call-test/. Copy for that page lives in the page itself.
export const DEMO_CALL_TEST_PATH = '/demo-call-test/';
export const DEMO_CALL_TEST_DATE = '2026-12-05';

export const DEMO_CALL_TEST = [
  { slug: 'smith-ai', id: 'smithai', name: 'Smith.ai' },
  { slug: 'dialzara', id: 'dialzara', name: 'Dialzara' },
  { slug: 'my-ai-front-desk', id: 'my-ai-front-desk', name: 'My AI Front Desk' },
  { slug: 'upfirst', id: 'upfirst', name: 'Upfirst' },
  { slug: 'viva-ai', id: 'viva-ai', name: 'Viva AI' },
  { slug: 'dentina', id: 'dentina', name: 'Dentina' },
  { slug: 'lexidesk', id: 'lexidesk', name: 'Lexidesk' },
  { slug: 'rosie', id: 'rosie', name: 'Rosie' },
  { slug: 'oncrew', id: 'oncrew', name: 'OnCrew' },
  { slug: 'turnkey-dispatch', id: 'turnkey-dispatch', name: 'Turnkey Dispatch' },
  { slug: 'zinng-ai', id: 'zinngai', name: 'Zinng.ai' },
  { slug: 'marlie-ai', id: 'marlie-ai-towing', name: 'Marlie AI' },
  { slug: 'after-hours-ai', id: 'after-hours-ai', name: 'After Hours AI' },
  { slug: 'allo', id: 'allo', name: 'Allo' },
];

export function demoCallTestFor(slug) {
  return DEMO_CALL_TEST.find((row) => row.slug === slug) || null;
}
