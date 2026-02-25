import React, { useState } from 'react'
import '../styles/Page1.css'

function Page1({ onOpen }) {
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    setOpened(true)
    // Переход на следующую страницу через 1.5 секунды после открытия
    setTimeout(() => {
      if (onOpen) onOpen()
    }, 1500)
  }

  return (
    <div className="page1">
      <div className={`gift-box ${opened ? 'opened' : ''}`} onClick={handleOpen}>
        {/* Коробка */}
        <div className="box-wrapper">
          {/* Крышка коробки */}
          <div className="box-lid">
            <div className="lid-top"></div>
            <div className="lid-side lid-front"></div>
            <div className="lid-side lid-back"></div>
            <div className="lid-side lid-left"></div>
            <div className="lid-side lid-right"></div>
          </div>

          {/* Основная коробка */}
          <div className="box-body">
            <div className="box-front"></div>
            <div className="box-back"></div>
            <div className="box-left"></div>
            <div className="box-right"></div>
            <div className="box-bottom"></div>
          </div>

          {/* Бант */}
          <div className="ribbon ribbon-horizontal"></div>
          <div className="ribbon ribbon-vertical"></div>
          <div className="bow"></div>
        </div>

        {/* Конфетти при открытии */}
        {opened && (
          <>
            <div className="confetti confetti-1">🌹</div>
            <div className="confetti confetti-2">💕</div>
            <div className="confetti confetti-3">🎉</div>
            <div className="confetti confetti-4">💗</div>
            <div className="confetti confetti-5">✨</div>
            <div className="confetti confetti-6">❤️</div>
          </>
        )}

        {/* Текст */}
        {!opened && (
          <div className="gift-text">
            <p className="gift-hint">Нажми на подарок 🎁</p>
          </div>
        )}

        {opened && (
          <div className="gift-message">
            <p>Увидимся на следующией странице! 💕</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Page1
