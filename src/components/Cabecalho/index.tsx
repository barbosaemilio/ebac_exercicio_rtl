import styled from 'styled-components';

const Header = styled.header`
  background-color: ${props => props.theme.colors.primary};
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Titulo = styled.h1`
  color: ${props => props.theme.colors.text};
  margin: 0;
  font-size: 24px;
`;

const Cabecalho = () => {
  return (
    <Header>
      <Titulo>Meu Blog</Titulo>
    </Header>
  );
};

export default Cabecalho; 