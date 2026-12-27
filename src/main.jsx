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
document.documentElement.classList.add('spark-loading')
/* behavior instant is essential: plain scrollTo inherits CSS
   smooth scrolling, gets interrupted by the loader lock, and
   leaves the refresh part-way down the page. */
window.scrollTo({top:0,left:0,behavior:'instant'})
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
