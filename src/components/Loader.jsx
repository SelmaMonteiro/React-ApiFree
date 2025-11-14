import React from 'react'

function Loader() {
  return (
    <div className="loader-wrapper">
      <div className="loader" aria-label="Carregando" />
      <p>Carregando...</p>
    </div>
  )
}

export default Loader