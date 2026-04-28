import styled from 'styled-components';
import Post from '../Post';

const ListaContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const Titulo = styled.h2`
  text-align: center;
  color: ${props => props.theme.colors.text};
`;

interface Vaga {
  id: number;
  imageUrl: string;
  title: string;
  content: string;
}

const ListaVagas = () => {
  const vagas: Vaga[] = [
    {
      id: 1,
      imageUrl: "/Batmovel-projeto.jpg",
      title: "Miniatura do Batmóvel",
      content: "Olha só que legal minha miniatura do Batmóvel."
    }
  ];

  return (
    <ListaContainer>
      <Titulo>Vagas Disponíveis</Titulo>
      {vagas.map(vaga => (
        <Post key={vaga.id} imageUrl={vaga.imageUrl}>
          <strong>{vaga.title}</strong>
          <p>{vaga.content}</p>
        </Post>
      ))}
    </ListaContainer>
  );
};

export default ListaVagas; 