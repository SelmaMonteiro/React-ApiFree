import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import './App.css'

function App() {
  const [gato, setGato] = useState(null)
  const [loading, setLoading] = useState(false)

  // Função para buscar uma imagem de gato
  async function buscarGato() {
    try {
      setLoading(true)
      const resposta = await fetch('https://api.thecatapi.com/v1/images/search')
      const dados = await resposta.json()
      setGato(dados[0])
    } catch (err) {
      console.error('Erro ao buscar gato:', err)
    } finally {
      setLoading(false)
    }
  }

  // Chama a API quando o app for carregado
  useEffect(() => {
    buscarGato()
  }, [])

  return (
    <div className="container">
      <h1>🐱 Imagens Aleatórias de Gatos 🐾</h1>
      {loading ? (
        <Loader />
      ) : gato ? (
        <div className="card">
          <img src={gato.url} alt="Gato fofo" />
          <button onClick={buscarGato}>Mostrar outro gato</button>
        </div>
      ) : (
        <p>Nenhum gato disponível agora.</p>
      )}
    </div>
  )
}

export default App
