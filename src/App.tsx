import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './App.css'
import HomePage from './pages/HomePage';
import { BrowserRouter } from 'react-router-dom';

function App() {

  return (
    <MantineProvider>
        <BrowserRouter>
            <HomePage/>
        </BrowserRouter>
    </MantineProvider>
  )
}

export default App
