import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components'
import PostComments from '.';

//tema mock que imita o tema real
const mockTheme = {
    colors: {
        cardBg: '#ffffff',
        border: '#cccccc',
        background: '#f5f5f5',
        text: '#333333',
        primary: '#007bff',
    }
};

//função para renderizar com o tema
const renderWithTheme = (component: React.ReactElement) => {
    return render(
        <ThemeProvider theme={mockTheme}>
            {component}
        </ThemeProvider>
    );
}

describe('Teste para o componente PostComments', () => {
    it('Deve renderizar o componente corretamente', () => {
        renderWithTheme(<PostComments/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });

    it('Deve inserir dois comentários',() => {
        renderWithTheme(<PostComments/>);

        const input = screen.getByTestId('comment-input');
        const button = screen.getByTestId('comment-button');

        //insere o primeiro comentário:
        fireEvent.change(input, {target:{value:'Primeiro comentário'}});
        fireEvent.click(button);

        //insere o segundo comentário:
        fireEvent.change(input,{target:{value:'Segundo comentário'}});
        fireEvent.click(button);

        //Verifica se os dois comentários aparecem na tela:
        const commentItems = screen.getAllByTestId('comment-item');
        expect(commentItems).toHaveLength(2);
        expect(commentItems[0]).toHaveTextContent('Primeiro comentário');
        expect(commentItems[1]).toHaveTextContent('Segundo comentário');
    });

    it('Deve limpar o input após adicionar um comentário', () => {
        renderWithTheme(<PostComments/>);

        const input = screen.getByTestId('comment-input');
        const button = screen.getByTestId('comment-button');

        fireEvent.change(input, {target:{value:'Preciso de um trabalho!!'}});
        fireEvent.click(button);

        expect(input).toHaveValue('');
    });
});