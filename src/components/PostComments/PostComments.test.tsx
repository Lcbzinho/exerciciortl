import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PostComments from '.';

describe('Teste para o componente PostComments', () => {
    it('Deve inserir dois comentários e exibi-los na lista', async () => {
        render(<PostComments />);

        const textarea = screen.getByTestId('comment-textarea') as HTMLTextAreaElement;
        const button = screen.getByTestId('comment-button');

        await userEvent.type(textarea, 'Primeiro comentário');
        await userEvent.click(button);

        // textarea deve limpar após o envio
        expect(textarea.value).toBe('');

        await userEvent.type(textarea, 'Segundo comentário');
        await userEvent.click(button);

        const items = screen.getAllByTestId('comment-item');
        expect(items).toHaveLength(2);
        expect(screen.getByText('Primeiro comentário')).toBeInTheDocument();
        expect(screen.getByText('Segundo comentário')).toBeInTheDocument();
    });
});