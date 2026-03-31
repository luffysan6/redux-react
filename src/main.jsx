import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// import './index.css'
import App from './App.jsx'
import CounterProvider from './store/CounterProvider.jsx'
import Counter from './Counter.jsx'
import { Provider } from 'react-redux'
import store from './shop/store.js'

createRoot(document.getElementById('root')).render(
  
   <Provider store={store}>
   <Counter/>
   </Provider>
   
  

 
   
  
)
