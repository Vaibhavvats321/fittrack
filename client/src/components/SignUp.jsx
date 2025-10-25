import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
    Width: 100%;
    max-width: 500px;
    display: flex;
    flex-direction: column;
    gap: 36px;
`;
const Title = styled.div`
    font-size: 30px;
    font-weight: 800;
    color: ${({theme}) => theme.text_primary};
`;
const Span = styled.div``;

const SignUp = () => {
  return (
    <Container>
      <div>
        <Title>Welcome to Fittrack 👋</Title>
        <Span>Please register with your details here</Span>
      </div>
    </Container>
  )
}

export default SignUp
