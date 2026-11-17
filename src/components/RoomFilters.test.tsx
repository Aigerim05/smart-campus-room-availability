import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import RoomFilters from './RoomFilters';

const render = (attendeesInput: string, selectedEquipment: string[] = []) =>
  renderToStaticMarkup(
    <RoomFilters
      attendeesInput={attendeesInput}
      onAttendeesChange={() => {}}
      equipmentOptions={['Projector', 'Whiteboard']}
      selectedEquipment={selectedEquipment}
      onToggleEquipment={() => {}}
    />
  );

describe('RoomFilters', () => {
  it('shows no validation message for a valid attendee count', () => {
    expect(render('12')).not.toContain('Enter a whole number');
  });

  it('shows a validation message for an invalid attendee count', () => {
    expect(render('0')).toContain('Enter a whole number of 1 or more.');
    expect(render('2.5')).toContain('Enter a whole number of 1 or more.');
  });

  it('marks only the selected equipment chips as pressed', () => {
    const html = render('5', ['Whiteboard']);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toMatch(/aria-pressed="true"[^>]*>[\s\S]*Whiteboard/);
  });
});
