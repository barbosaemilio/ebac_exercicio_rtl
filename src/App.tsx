import styled from 'styled-components';
import Cabecalho from './components/Cabecalho';
import Hero from './components/Hero';
import ListaVagas from './components/ListaVagas';
import Formulario from './components/Formulario';
import ThemeToggle from './components/ThemeToggle';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  transition: all 0.3s ease;
`;

function App() {
  return (
    <AppContainer>
      <ThemeToggle />
      <Cabecalho />
      <Hero />
      <ListaVagas />
      <Formulario />
    </AppContainer>
  );
}

export default App;