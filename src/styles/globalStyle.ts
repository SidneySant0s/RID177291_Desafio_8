import styled, { createGlobalStyle } from 'styled-components'
import type { DefaultTheme } from 'styled-components'
import { pxToRem } from '../utils'

export const GlobalStyle = createGlobalStyle<{ theme?: DefaultTheme }>`
    body, html{
        background-color:${(props) => props.theme.appBackground};
        color: ${(props) => props.theme.appColor};
        margin: 0;
        padding: 0;
        font-family: "Poppins", sans-serif;
    }
    h1, h2, p, ul, li{
        margin: 0;
        padding: 0;
    }
`

//Estilo de botão
export const GradienteButton = styled.button<{ theme?: DefaultTheme }>`
    background: linear-gradient(
    90deg,
    ${(props) => props.theme.button.gradient[0]},
    ${(props) => props.theme.button.gradient[1]},
    ${(props) => props.theme.button.gradient[2]}
  );
  color: ${(props) => props.theme.button.textcolor};
  border-radius: ${pxToRem(8)};
  box-sizing: border box;
  cursor: pointer;
  font-size: ${pxToRem(16)};
  height: ${pxToRem(50)}
  padding:${pxToRem(16)};
  transition: background-color 0.3s;
  width: 100%;
`
