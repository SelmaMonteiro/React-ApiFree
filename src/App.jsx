import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [gato, setGato] = useState(null)

  // Função para buscar uma imagem de gato
  async function buscarGato() {
    const resposta = await fetch('https://api.thecatapi.com/v1/images/search')
    const dados = await resposta.json()
    setGato(dados[0])
  }

  // Chama a API quando o app for carregado
  useEffect(() => {
    buscarGato()
  }, [])

  return (
    <div className="container">
      <h1>🐱 Imagens Aleatórias de Gatos 🐾</h1>
      {gato ? (
        <div className="card">
          <img src={gato.url} alt="Gato fofo" />
          <button onClick={buscarGato}>Mostrar outro gato</button>
        </div>
      ) : (
        <p>Carregando...</p>
      )}
    </div>
  )
}

export default App
