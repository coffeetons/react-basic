import { useState } from 'react'

import { Conteudo, Header, Footer } from './components'

import './App.css'
import { Children } from 'react'

function App() {
 

  return (
    <>
    <div className='bg-gray-400'>
      <Header nomeUsuario='Matheus'/>
      <Conteudo>
        <h1> Fox </h1>
        <p> the quick brown fox</p>
      </Conteudo>
      <Footer author='Matheus'/>
    </div>
    </>
  )
}

export default App
