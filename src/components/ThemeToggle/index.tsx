// src/components/ThemeToggle/index.tsx
import styled from 'styled-components';
import { useTheme } from '../../contexts/ThemeContext';

const ToggleButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 10px 20px;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  z-index: 1000;
  
  &:hover {
    opacity: 0.9;
    transform: scale(1.05);
  }
`;

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  
  return (
    <ToggleButton onClick={toggleTheme}>
      {isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Escuro'}
    </ToggleButton>
  );
};

export default ThemeToggle;