import styled from 'styled-components'
import { pxToRem } from '@/utils'

export const Logo = styled.figure<{ height: number; width: number }>`
  background-image: url(/${(props) => props.theme.appIcon});
  background-size: cover;
  height: ${(props) => pxToRem(props.height)};
  width: ${(props) => pxToRem(props.width)};
  padding: ${pxToRem(1)};
  margin: 0;
`
export const Logo2 = styled.figure<{ height: number; width: number }>`
  background-image: url(/${(props) => props.theme.appIcon2});
  background-size: cover;
  height: ${(props) => pxToRem(props.height)};
  width: ${(props) => pxToRem(props.width)};
  padding: 0;
  margin: 0;
`
export const Logo3 = styled.figure<{ height: number; width: number }>`
  background-image: url(/${(props) => props.theme.appIcon});
  background-size: cover;
  height: ${(props) => pxToRem(props.height)};
  width: ${(props) => pxToRem(props.width)};
  padding: 0;
`
