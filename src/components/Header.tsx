import { pxToRem } from '@/utils'
import styled from 'styled-components'
import { Logo, Logo2 } from './Logo'

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${pxToRem(16)} ${pxToRem(32)};
  background-color: ${(props) => props.theme.appBackground};
  color: ${(props) => props.theme.appColor};
  position: sticky;
`
const Nav = styled.nav`
  display: flex;
  gap: ${pxToRem(32)};
  margin: 0 auto;
`
const NavLink = styled.a`
  font-size: ${pxToRem(16)};
  color: ${(props) => props.theme.appColor};
  text-decoration: none;
  transtion: color 0.3s;
`
const SocialIcons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${pxToRem(36)};
  margin: 0 ${pxToRem(20)} 0 0;
`

function Header() {
  return (
    <HeaderContainer>
      <Nav>
        <NavLink href="#projects">Projetos</NavLink>
        <NavLink href="#technologic">Tecnologia</NavLink>
        <NavLink href="#about">Sobre mim</NavLink>
        <NavLink href="#contact">Contato</NavLink>
      </Nav>
      <SocialIcons>
        <Logo height={25} width={25} />
        <Logo2 height={25} width={25} />
      </SocialIcons>
    </HeaderContainer>
  )
}

export default Header
