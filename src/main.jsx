import React from 'react'; import {createRoot} from 'react-dom/client'
import '@fontsource/syne/700.css'; import '@fontsource/syne/800.css'
import '@fontsource/space-grotesk/400.css'; import '@fontsource/space-grotesk/500.css'; import '@fontsource/space-grotesk/700.css'
import '@fontsource/instrument-serif/400-italic.css'
import App from './App.jsx'; import './styles/base.css'; import './styles/sections.css'
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
