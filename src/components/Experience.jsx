import { Physics } from '@react-three/rapier'
import { Environment, OrbitControls } from '@react-three/drei'
import { OfficeEnvironment } from './OfficeEnvironment'
import { CharacterController } from './CharacterController'

export default function Experience() {
  return (
    <>
      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-camera-top={20}
        shadow-camera-right={20}
        shadow-camera-bottom={-20}
        shadow-camera-left={-20}
      />
      
      {/* Ambiente HDR */}
      <Environment preset="apartment" />

      {/* Física del juego */}
      <Physics debug={false}>
        <OfficeEnvironment />
        <CharacterController />
      </Physics>
    </>
  )
}
