import styled from 'styled-components';

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.secondary} 100%);
  padding: 60px 20px;
  text-align: center;
  color: white;
`;

const HeroTitle = styled.h2`
  font-size: 36px;
  margin-bottom: 16px;
`;

const HeroSubtitle = styled.p`
  font-size: 18px;
  max-width: 600px;
  margin: 0 auto;
`;

const Hero = () => {
  return (
    <HeroSection>
      <HeroTitle>Bem-vindo ao meu Blog</HeroTitle>
      <HeroSubtitle>
        Compartilhando momentos e aventuras incríveis
      </HeroSubtitle>
    </HeroSection>
  );
};

export default Hero; 