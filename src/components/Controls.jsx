import { useState, useEffect } from 'react'

export const Controls = () => {
  const [voiceActive, setVoiceActive] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'KeyV') {
        setVoiceActive(true)
      }
    }

    const handleKeyUp = (e) => {
      if (e.code === 'KeyV') {
        setVoiceActive(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  return (
    <>
      <div className={`voice-status ${voiceActive ? 'active' : ''}`}>
        <svg className="mic-icon" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" />
        </svg>
        <span>{voiceActive ? 'Micrófono Activo' : 'Presiona V para hablar'}</span>
      </div>

      <div className="controls-info">
        <h3>🎮 Controles</h3>
        <p><strong>W/↑</strong> - Avanzar</p>
        <p><strong>S/↓</strong> - Retroceder</p>
        <p><strong>A/←</strong> - Izquierda</p>
        <p><strong>D/→</strong> - Derecha</p>
        <p><strong>Espacio</strong> - Saltar</p>
        <p><strong>V</strong> - Mantener para hablar</p>
        <p><strong>Mouse</strong> - Rotar cámara</p>
      </div>

      <div className="player-info">
        <h3>🏢 Office Game</h3>
        <p>👤 Estado: Conectado</p>
        <p>🎯 Rol: Desarrollador</p>
      </div>
    </>
  )
}
