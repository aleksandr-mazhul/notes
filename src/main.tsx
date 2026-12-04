import { createRoot } from 'react-dom/client'
import App from './components/App.tsx'
import { useThemeStore } from './stores/theme.state.ts'
import './styles/index.css'

document.documentElement.dataset.theme = useThemeStore.getState().theme
useThemeStore.subscribe(({ theme }) => {
  document.documentElement.dataset.theme = theme
})

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  <App />,
  // </StrictMode>,
)
