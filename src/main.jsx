import React from 'react'; import {createRoot} from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/300.css'; import '@fontsource/plus-jakarta-sans/300-italic.css'
import '@fontsource/plus-jakarta-sans/400.css'; import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'; import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/ibm-plex-mono/400.css'; import '@fontsource/ibm-plex-mono/500.css'
import App from './App.jsx'; import './styles/redesign.css'
/* Refresh must land at the top, not wherever the browser
   restored the scroll to. A real section anchor in the URL
   is intentional and still honoured by the app. */
if('scrollRestoration' in history)history.scrollRestoration='manual'
if(!location.hash||location.hash==='#top'||location.hash.startsWith('#work/'))
 scrollTo(0,0)
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
