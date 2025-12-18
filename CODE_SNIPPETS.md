# 💻 Código Útil - Snippets y Ejemplos

## 🎮 Sistema de Roles de Jugador

### Implementar Roles por Jugador

Crea `src/config/roles.js`:

```jsx
export const PLAYER_ROLES = {
  PROGRAMMER: {
    id: 'programmer',
    name: 'Programador',
    color: '#3b82f6',
    area: { x: -10, z: -10 },
    skills: ['JavaScript', 'React', 'Node.js']
  },
  DESIGNER: {
    id: 'designer',
    name: 'UI/UX Designer',
    color: '#8b5cf6',
    area: { x: 10, z: -10 },
    skills: ['Figma', 'Photoshop', 'Sketch']
  },
  FRONTEND: {
    id: 'frontend',
    name: 'Frontend Dev',
    color: '#10b981',
    area: { x: -10, z: 10 },
    skills: ['HTML', 'CSS', 'TypeScript']
  },
  ADMIN: {
    id: 'admin',
    name: 'Administrador',
    color: '#f59e0b',
    area: { x: 10, z: 10 },
    skills: ['Excel', 'Management', 'Reports']
  }
}

export const getRoleByArea = (x, z) => {
  const roles = Object.values(PLAYER_ROLES)
  return roles.find(role => {
    const distance = Math.sqrt(
      Math.pow(x - role.area.x, 2) + 
      Math.pow(z - role.area.z, 2)
    )
    return distance < 5 // Radio de 5 unidades
  })
}
```

### Usar Roles en el Juego

En `CharacterController.jsx`:

```jsx
import { PLAYER_ROLES, getRoleByArea } from '../config/roles'
import { useState, useEffect } from 'react'

export const CharacterController = () => {
  const [currentRole, setCurrentRole] = useState(null)

  useFrame(() => {
    if (rigidBodyRef.current) {
      const pos = rigidBodyRef.current.translation()
      const role = getRoleByArea(pos.x, pos.z)
      if (role && role !== currentRole) {
        setCurrentRole(role)
        console.log(`Entraste al área de: ${role.name}`)
      }
    }
  })

  return (
    <>
      {/* Tu código existente */}
      {currentRole && (
        <Html position={[0, 3, 0]}>
          <div style={{
            background: currentRole.color,
            padding: '8px 16px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {currentRole.name}
          </div>
        </Html>
      )}
    </>
  )
}
```

---

## 🎤 Sistema de Chat de Voz (Preparación)

### Hook para Micrófono

Crea `src/hooks/useMicrophone.js`:

```jsx
import { useState, useEffect } from 'react'

export const useMicrophone = () => {
  const [isActive, setIsActive] = useState(false)
  const [stream, setStream] = useState(null)

  useEffect(() => {
    if (isActive) {
      // Solicitar acceso al micrófono
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(mediaStream => {
          setStream(mediaStream)
          console.log('Micrófono activado')
        })
        .catch(err => {
          console.error('Error al acceder al micrófono:', err)
          setIsActive(false)
        })
    } else {
      // Detener el stream cuando se desactiva
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
        setStream(null)
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [isActive])

  const toggle = () => setIsActive(!isActive)

  return { isActive, toggle, stream }
}
```

### Usar en Controls.jsx

```jsx
import { useMicrophone } from '../hooks/useMicrophone'

export const Controls = () => {
  const { isActive, toggle } = useMicrophone()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'KeyV') toggle()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggle])

  return (
    <div className={`voice-status ${isActive ? 'active' : ''}`}>
      🎤 {isActive ? 'Hablando...' : 'Presiona V'}
    </div>
  )
}
```

---

## 👥 Sistema de Multijugador Básico (Socket.io)

### Instalar Socket.io

```bash
npm install socket.io-client
```

### Cliente Socket

Crea `src/services/socket.js`:

```jsx
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3001' // Tu servidor

class SocketService {
  constructor() {
    this.socket = null
    this.players = {}
  }

  connect(playerName) {
    this.socket = io(SOCKET_URL)

    this.socket.on('connect', () => {
      console.log('Conectado al servidor')
      this.socket.emit('playerJoin', { name: playerName })
    })

    this.socket.on('playersList', (players) => {
      this.players = players
    })

    this.socket.on('playerMoved', ({ id, position, rotation }) => {
      if (this.players[id]) {
        this.players[id].position = position
        this.players[id].rotation = rotation
      }
    })

    this.socket.on('playerLeft', (id) => {
      delete this.players[id]
    })
  }

  sendPosition(position, rotation) {
    if (this.socket) {
      this.socket.emit('updatePosition', { position, rotation })
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
    }
  }
}

export const socketService = new SocketService()
```

### Usar en CharacterController

```jsx
import { socketService } from '../services/socket'

export const CharacterController = () => {
  useEffect(() => {
    socketService.connect('Player1')
    return () => socketService.disconnect()
  }, [])

  useFrame(() => {
    if (rigidBodyRef.current) {
      const pos = rigidBodyRef.current.translation()
      socketService.sendPosition(
        { x: pos.x, y: pos.y, z: pos.z },
        rotation
      )
    }
  })
}
```

### Componente para Otros Jugadores

Crea `src/components/OtherPlayers.jsx`:

```jsx
import { useEffect, useState } from 'react'
import { socketService } from '../services/socket'
import { OfficeWorker } from './OfficeWorker'

export const OtherPlayers = () => {
  const [players, setPlayers] = useState({})

  useEffect(() => {
    const interval = setInterval(() => {
      setPlayers({ ...socketService.players })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {Object.entries(players).map(([id, player]) => (
        <group 
          key={id} 
          position={[player.position.x, player.position.y, player.position.z]}
          rotation={[0, player.rotation, 0]}
        >
          <OfficeWorker />
          <Html position={[0, 2.5, 0]}>
            <div style={{
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px'
            }}>
              {player.name}
            </div>
          </Html>
        </group>
      ))}
    </>
  )
}
```

---

## 🎯 Sistema de Interacciones

### Detectar Objetos Cercanos

Crea `src/hooks/useNearbyObjects.js`:

```jsx
import { useState, useEffect } from 'react'

export const useNearbyObjects = (playerPosition, objects, radius = 2) => {
  const [nearbyObjects, setNearbyObjects] = useState([])

  useEffect(() => {
    const nearby = objects.filter(obj => {
      const distance = Math.sqrt(
        Math.pow(playerPosition.x - obj.position.x, 2) +
        Math.pow(playerPosition.z - obj.position.z, 2)
      )
      return distance < radius
    })

    setNearbyObjects(nearby)
  }, [playerPosition, objects, radius])

  return nearbyObjects
}
```

### Usar Interacciones

En `CharacterController.jsx`:

```jsx
const interactableObjects = [
  { id: 'coffee', position: { x: 0, z: 18 }, name: 'Máquina de Café' },
  { id: 'desk1', position: { x: -10, z: -10 }, name: 'Escritorio Dev' }
]

const [playerPos, setPlayerPos] = useState({ x: 0, z: 0 })
const nearbyObjects = useNearbyObjects(playerPos, interactableObjects)

useFrame(() => {
  if (rigidBodyRef.current) {
    const pos = rigidBodyRef.current.translation()
    setPlayerPos({ x: pos.x, z: pos.z })
  }
})

useEffect(() => {
  const handleInteract = (e) => {
    if (e.code === 'KeyE' && nearbyObjects.length > 0) {
      console.log(`Interactuando con: ${nearbyObjects[0].name}`)
      // Aquí puedes ejecutar la acción de interacción
    }
  }

  window.addEventListener('keydown', handleInteract)
  return () => window.removeEventListener('keydown', handleInteract)
}, [nearbyObjects])
```

### UI de Interacción

```jsx
{nearbyObjects.length > 0 && (
  <Html position={[0, 0.5, 0]}>
    <div style={{
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '8px 16px',
      borderRadius: '8px',
      textAlign: 'center'
    }}>
      Presiona E para interactuar<br/>
      {nearbyObjects[0].name}
    </div>
  </Html>
)}
```

---

## 🏆 Sistema de Tareas/Objetivos

### Crear Tareas

Crea `src/config/tasks.js`:

```jsx
export const TASKS = [
  {
    id: 'task1',
    title: 'Revisar Correos',
    description: 'Ve a tu escritorio y revisa los correos',
    location: { x: -10, z: -10 },
    reward: 100,
    completed: false
  },
  {
    id: 'task2',
    title: 'Reunión de Equipo',
    description: 'Asiste a la sala de reuniones',
    location: { x: 0, z: 0 },
    reward: 200,
    completed: false
  },
  {
    id: 'task3',
    title: 'Tomar Café',
    description: 'Ve a la máquina de café',
    location: { x: 0, z: 18 },
    reward: 50,
    completed: false
  }
]
```

### Hook de Tareas

Crea `src/hooks/useTasks.js`:

```jsx
import { useState } from 'react'
import { TASKS } from '../config/tasks'

export const useTasks = () => {
  const [tasks, setTasks] = useState(TASKS)
  const [score, setScore] = useState(0)

  const completeTask = (taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId && !task.completed) {
        setScore(s => s + task.reward)
        return { ...task, completed: true }
      }
      return task
    }))
  }

  const checkTaskCompletion = (playerPosition) => {
    tasks.forEach(task => {
      if (!task.completed) {
        const distance = Math.sqrt(
          Math.pow(playerPosition.x - task.location.x, 2) +
          Math.pow(playerPosition.z - task.location.z, 2)
        )
        if (distance < 2) {
          completeTask(task.id)
          console.log(`¡Tarea completada! ${task.title} +${task.reward} puntos`)
        }
      }
    })
  }

  return { tasks, score, checkTaskCompletion }
}
```

### UI de Tareas

Crea `src/components/TasksUI.jsx`:

```jsx
export const TasksUI = ({ tasks, score }) => {
  const activeTasks = tasks.filter(t => !t.completed)
  
  return (
    <div style={{
      position: 'absolute',
      top: '100px',
      right: '20px',
      background: 'rgba(0,0,0,0.7)',
      color: 'white',
      padding: '15px',
      borderRadius: '8px',
      minWidth: '250px'
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>📋 Tareas ({activeTasks.length})</h3>
      <div style={{ marginBottom: '10px' }}>
        🏆 Puntos: {score}
      </div>
      {activeTasks.map(task => (
        <div key={task.id} style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '8px',
          marginBottom: '8px',
          borderRadius: '4px'
        }}>
          <div style={{ fontWeight: 'bold' }}>{task.title}</div>
          <div style={{ fontSize: '12px', opacity: 0.8 }}>
            {task.description}
          </div>
          <div style={{ fontSize: '12px', color: '#fbbf24' }}>
            +{task.reward} puntos
          </div>
        </div>
      ))}
    </div>
  )
}
```

---

## 🎨 Animaciones con Framer Motion

### Instalar

```bash
npm install framer-motion
```

### Animar UI

```jsx
import { motion } from 'framer-motion'

export const Controls = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="controls-info"
    >
      {/* Contenido */}
    </motion.div>
  )
}
```

---

¡Usa estos snippets para extender tu juego! 🚀
