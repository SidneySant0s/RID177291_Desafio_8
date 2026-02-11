import { GradienteButton } from './styles'
import { ThemeProvider } from 'styled-components'
import { GlobalStyle, darkTheme } from './styles'
import Header from './components/Header'

function App() {
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <GlobalStyle />
        <Header />
        <GradienteButton>Hello</GradienteButton>
        <button>teste</button>
      </ThemeProvider>
    </>
  )
}

export default App
