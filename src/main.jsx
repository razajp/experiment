import React from 'react'; import {createRoot} from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/300.css'; import '@fontsource/plus-jakarta-sans/300-italic.css'
import '@fontsource/plus-jakarta-sans/400.css'; import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'; import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/geist-mono/400.css'; import '@fontsource/geist-mono/500.css'
import App from './App.jsx'; import './styles/redesign.css'
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
