import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ListTodoComponent from './Components/ListTodoComponent'
import HeaderComponent from './Components/HeaderComponent'
import FooterComponent from './Components/FooterComponent'

function App() {
  return (
    <>
    <HeaderComponent/>
    <ListTodoComponent/>
    <FooterComponent/>
    </>
  )
}

export default App
