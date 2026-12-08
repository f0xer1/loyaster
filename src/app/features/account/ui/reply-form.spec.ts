import { fireEvent, render, screen } from '@testing-library/angular';
import { ReplyForm } from './reply-form';

describe('ReplyForm', () => {
  it('blocks an empty reply and sends the trimmed text', async () => {
    const send = vi.fn<(body: string) => void>();
    await render(ReplyForm, {
      inputs: { fieldId: 'reply-1', recipient: 'Michael Roberts' },
      on: { send },
    });
    const field = screen.getByRole('textbox', { name: 'Reply to Michael Roberts' });

    fireEvent.submit(field.closest('form')!);
    expect(send).not.toHaveBeenCalled();
    expect(await screen.findByText('Write a reply first.')).toBeTruthy();
    expect(field.getAttribute('aria-invalid')).toBe('true');

    fireEvent.input(field, { target: { value: '  Thanks, reviewing now.  ' } });
    expect(screen.queryByText('Write a reply first.')).toBeNull();
    fireEvent.submit(field.closest('form')!);
    expect(send).toHaveBeenCalledExactlyOnceWith('Thanks, reviewing now.');
  });

  it('keeps the text and disables the buttons while sending', async () => {
    const { rerender } = await render(ReplyForm, {
      inputs: { fieldId: 'reply-1', recipient: 'Michael Roberts', sending: true },
    });
    expect(screen.getByRole('button', { name: 'Sending…' })).toHaveProperty('disabled', true);
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveProperty('disabled', true);

    await rerender({
      inputs: { sending: false, failure: 'Something went wrong on our side.' },
      partialUpdate: true,
    });
    expect(screen.getByRole('alert').textContent).toContain('Your text is kept');
  });
});
