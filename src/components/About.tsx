import { pxToRem } from '@/utils'
import styled from 'styled-components'

export const AboutContainer = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${pxToRem(16)} ${pxToRem(32)};
  background-color: ${(props) => props.theme.appBackground};
  color: ${(props) => props.theme.appColor};
  position: sticky;
`
