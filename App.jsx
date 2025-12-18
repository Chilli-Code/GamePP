import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import Experience from './src/components/Experience'
import { Controls } from './src/components/Controls'
import { useMemo } from 'react'

export const Controls_Map = {
  forward: 'forward',
  back: 'back',
  left: 'left',
  right: 'right',
  jump: 'jump',
  voiceChat: 'voiceChat',
}

function App() {
  const map = useMemo(
    () => [
      { name: Controls_Map.forward, keys: ['ArrowUp', 'KeyW'] },
      { name: Controls_Map.back, keys: ['ArrowDown', 'KeyS'] },
      { name: Controls_Map.left, keys: ['ArrowLeft', 'KeyA'] },
      { name: Controls_Map.right, keys: ['ArrowRight', 'KeyD'] },
      { name: Controls_Map.jump, keys: ['Space'] },
      { name: Controls_Map.voiceChat, keys: ['KeyV'] },
    ],
    []
  )

  return (
    <>
      <KeyboardControls map={map}>
        <Canvas
          shadows
          camera={{ position: [0, 5, 10], fov: 50 }}
          style={{ width: '100vw', height: '100vh' }}
        >
          <Experience />
        </Canvas>
        <Controls />
      </KeyboardControls>
    </>
  )
}

export default App
