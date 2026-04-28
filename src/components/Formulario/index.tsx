import styled from 'styled-components';
import { useState, ChangeEvent, FormEvent } from 'react';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  background-color: ${props => props.theme.colors.postBg};
  border-radius: 8px;
  border: 1px solid ${props => props.theme.colors.border};
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 4px;
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 4px;
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  font-size: 16px;
  resize: vertical;
`;

const Button = styled.button`
  padding: 12px;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const Formulario = () => {
  const [nome, setNome] = useState('');
  const [comentario, setComentario] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => { // ← TIPO CORRETO
    e.preventDefault();
    alert(`Comentário enviado por ${nome}: ${comentario}`);
    setNome('');
    setComentario('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input 
        type="text" 
        placeholder="Seu nome"
        value={nome}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setNome(e.target.value)} // ← TIPO CORRETO
      />
      <TextArea 
        placeholder="Seu comentário"
        rows={4}
        value={comentario}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setComentario(e.target.value)} // ← TIPO CORRETO
      />
      <Button type="submit">Enviar</Button>
    </Form>
  );
};

export default Formulario; 