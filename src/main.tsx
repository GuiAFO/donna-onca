import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { vigiarVersao } from './lib/versao'

// garante que o aparelho (iPhone na tela de início) pegue a versão nova sozinho
vigiarVersao()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
