// src/components/PostComments/index.tsx
import styled from 'styled-components';
import { useState } from 'react';

const CommentsContainer = styled.div`
  margin-top: 20px;
  padding: 20px;
  background-color: ${props => props.theme.colors.cardBg};
  border-radius: 8px;
  border: 1px solid ${props => props.theme.colors.border};
`;

const CommentForm = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const CommentInput = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 4px;
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

const CommentButton = styled.button`
  padding: 10px 20px;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 0.9;
  }
`;

const CommentList = styled.ul`
  list-style: none;
  padding: 0;
`;

const CommentItem = styled.li`
  padding: 10px;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  color: ${props => props.theme.colors.text};
  
  &:last-child {
    border-bottom: none;
  }
`;

const PostComments = () => {
  const [comments, setComments] = useState<string[]>([]);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([...comments, newComment]);
      setNewComment('');
    }
  };

  return (
    <CommentsContainer>
      <CommentForm onSubmit={handleSubmit}>
        <CommentInput
          data-testid="comment-input"
          type="text"
          value={newComment}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewComment(e.target.value)}
          placeholder="Adicione um comentário..."
        />
        <CommentButton data-testid="comment-button" type="submit">Comentar</CommentButton>
      </CommentForm>
      <CommentList>
        {comments.map((comment, index) => (
          <CommentItem data-testid="comment-item" key={index}>{comment}</CommentItem>
        ))}
      </CommentList>
    </CommentsContainer>
  );
};

export default PostComments;