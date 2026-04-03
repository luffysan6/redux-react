import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// import './index.css'
import App from './App.jsx'
import CounterProvider from './store/CounterProvider.jsx'
import Counter from './Counter.jsx'
import { Provider } from 'react-redux'
import store from './shop/store.js'
import { BrowserRouter, Route, Routes } from 'react-router'
import Todo from './Todo.jsx'
import ProductCard from './ProductCard.jsx'

createRoot(document.getElementById('root')).render(
   <Provider store={store}> 
 <BrowserRouter>
 <Routes>
    
  {/* <Router path='/' element={<App/>}/> */}
  <Route path='/' element={<Counter/>}/>
  <Route path='/todo' element={<Todo/>}/>
  <Route path='/product' element={<ProductCard/>}/>
  
 </Routes>
 </BrowserRouter>
    </Provider>
  

 
   
  
)
