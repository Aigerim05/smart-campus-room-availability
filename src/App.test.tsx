import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';

describe('App', () => {
  const html = renderToStaticMarkup(<App />);

  it('renders every catalog room with the default attendee count and no equipment filter', () => {
    for (const name of ['A-101', 'B-220', 'C-305', 'D-410']) {
      expect(html).toContain(name);
    }
    expect(html).not.toContain('No rooms match');
  });

  it('shows the timeline for the default selected room', () => {
    expect(html).toContain("Today&#x27;s Schedule — A-101");
  });

  it('offers equipment filters drawn from the catalog', () => {
    expect(html).toContain('Video Conferencing Unit');
    expect(html).toContain('Fume Hood');
  });

  it('marks the fully blocked catalog room in the selector', () => {
    expect(html).toContain('Blocked');
  });
});
