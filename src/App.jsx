import React, { useState } from 'react'
import './App.css'
import Page1 from './pages/Page1'
import Page3 from './pages/Page3'
import Page4 from './pages/Page4'

function App() {
  const [currentPage, setCurrentPage] = useState(0)

  const nextPage = () => {
    if (currentPage < 2) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const pages = [
    <Page1 key={1} onOpen={nextPage} />,
    <Page3 key={2} />,
    <Page4 key={3} />
  ]

  return (
    <div className="app">
      <div className="page-container">
        {pages[currentPage]}
      </div>
      
      <div className="navigation">
        <button 
          className="nav-btn prev-btn"
          onClick={prevPage}
          disabled={currentPage === 0}
        >
          ← Назад
        </button>
        
        <div className="page-counter">
          {currentPage + 1} / 3
        </div>
        
        <button 
          className="nav-btn next-btn"
          onClick={nextPage}
          disabled={currentPage === 2}
        >
          Вперед →
        </button>
      </div>

      <div className="dots">
        {pages.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentPage ? 'active' : ''}`}
            onClick={() => setCurrentPage(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
