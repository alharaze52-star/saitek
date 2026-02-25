import React from 'react'
import '../styles/Page2.css'

function Page2() {
  const memories = [
    { emoji: '🌟', title: 'Первая встреча', text: 'Момент, когда всё началось' },
    { emoji: '😊', title: 'Твоя улыбка', text: 'Самое красивое в мире' },
    { emoji: '🎭', title: 'Смех вместе', text: 'Каждый день радости' },
    { emoji: '🌙', title: 'Ночные разговоры', text: 'Бесценные моменты' },
    { emoji: '💑', title: 'Близость', text: 'Твоё тепло рядом' },
    { emoji: '🎁', title: 'Сюрпризы', text: 'Неожиданные радости' }
  ]

  return (
    <div className="page2">
      <h1 className="title">Наши моменты</h1>
      <div className="memories-grid">
        {memories.map((memory, index) => (
          <div key={index} className="memory-card">
            <div className="emoji">{memory.emoji}</div>
            <h3>{memory.title}</h3>
            <p>{memory.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Page2
