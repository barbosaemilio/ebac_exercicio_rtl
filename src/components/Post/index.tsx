// src/components/Post/index.tsx
import styled from 'styled-components';
import { ReactNode } from 'react';

// Estilos do componente
const PostContainer = styled.article`
  background-color: ${props => props.theme.colors.postBg};
  border-radius: 8px;
  padding: 20px;
  margin: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.border};
  transition: all 0.3s ease;
`;

const PostImage = styled.img`
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 15px;
`;

const PostContent = styled.div`
  color: ${props => props.theme.colors.text};
  font-size: 16px;
  line-height: 1.6;
`;

interface PostProps {
  imageUrl: string;
  children: ReactNode;
}

const Post = ({ imageUrl, children }: PostProps) => {
  return (
    <PostContainer>
      <PostImage src={imageUrl} alt="Post content" />
      <PostContent>{children}</PostContent>
    </PostContainer>
  );
};

export default Post;