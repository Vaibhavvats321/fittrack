import { React, useState } from 'react'
import styled from 'styled-components'
import LogoImage from '../utils/Images/Logo.png'
import AuthImage from '../utils/Images/AuthImage.jpg'
import SignIn from '../components/SignIn.jsx'
import SignUp from '../components/SignUp.jsx'

const Container = styled.div`
    height: 100vh;
    flex: 1;
    display: flex;
    background-color: ${(theme) => theme.bg};
    @media (max-width: 700px) {
      flex-direction: column;
    }
`;

const Left = styled.div`
  flex: 1;
  background: blue;
  border-right: 1px solid ${(theme) => theme.text_secondary};
    @media (max-width: 700px) {
      display: none;
    }
`;

const Right = styled.div`
  flex: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 40px;
  gap: 16px;
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
    position: absolute;
    width: 70px;
    top: 40px;
    left: 60px;
    z-index: 10;
`;

const Image = styled.img`
    position: relative;
    height: 100%;
    width: 100%    
`;

const Text = styled.div`
    font-size: 16px;
    text-align: center;
    color: ${({theme}) => theme.text_secondary};
    margin-top: 16px;
    @media (max-width: 400px){
    font-size: 14px
    }
`;
const TextButton = styled.span`
    color: ${({theme}) => theme.primary};
    cursor: pointer;
`;

const Authentication = () => {
    const [login, setLogin] = useState(false);
  return (
    <div>
      <Container>
        <Left>
            <Logo src={LogoImage}/>
            <Image src={AuthImage}/>
        </Left>
        <Right>{!login ? <><SignIn/>
        <Text>Don't Have an account? <TextButton onClick={()=>setLogin(true)}>SignUp</TextButton></Text></> : <><SignUp/>
        <Text>Already have an account? <TextButton onClick={()=>setLogin(false)}>SignIn</TextButton></Text></>}
        </Right>
      </Container>
    </div>
  )
}

export default Authentication
