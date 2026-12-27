import React from 'react'; import {createRoot} from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/300.css'; import '@fontsource/plus-jakarta-sans/300-italic.css'
import '@fontsource/plus-jakarta-sans/400.css'; import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'; import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/ibm-plex-mono/400.css'; import '@fontsource/ibm-plex-mono/500.css'
import jakarta700 from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2?url'
import plex400 from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2?url'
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
/* Fontsource faces use font-display:swap, so the loader used
   to paint in the smaller fallback font and then jump bigger
   in one jerk when Plus Jakarta Sans arrived. Preload the two
   faces the loader itself uses and paint the first frame only
   once they are ready (ink background meanwhile, same as the
   loader), so the counter is born at its final size. The
   timeout keeps a slow font from ever blocking the page. */
for(const href of [jakarta700,plex400]){
 const l=document.createElement('link')
 l.rel='preload';l.as='font';l.type='font/woff2';l.crossOrigin='anonymous';l.href=href
 document.head.appendChild(l)
}
const fontsReady=document.fonts?Promise.all([
 document.fonts.load('700 16px "Plus Jakarta Sans"'),
 document.fonts.load('400 12px "IBM Plex Mono"'),
]):Promise.resolve()
Promise.race([fontsReady,new Promise(r=>setTimeout(r,1000))]).then(()=>{
 createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
})
