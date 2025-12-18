import { RigidBody } from '@react-three/rapier'
import { Box, Cylinder, Sphere } from '@react-three/drei'

export const OfficeEnvironment = () => {
  return (
    <>
      {/* Suelo de la oficina */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[40, 0.2, 40]} />
          <meshStandardMaterial color="#e5e5e5" />
        </mesh>
      </RigidBody>

      {/* Paredes de la oficina */}
      {/* Pared izquierda */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[0.5, 5, 40]} position={[-20, 2.5, 0]} castShadow>
          <meshStandardMaterial color="#d4d4d8" />
        </Box>
      </RigidBody>

      {/* Pared derecha */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[0.5, 5, 40]} position={[20, 2.5, 0]} castShadow>
          <meshStandardMaterial color="#d4d4d8" />
        </Box>
      </RigidBody>

      {/* Pared frontal */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[40, 5, 0.5]} position={[0, 2.5, -20]} castShadow>
          <meshStandardMaterial color="#d4d4d8" />
        </Box>
      </RigidBody>

      {/* Pared trasera */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[40, 5, 0.5]} position={[0, 2.5, 20]} castShadow>
          <meshStandardMaterial color="#d4d4d8" />
        </Box>
      </RigidBody>

      {/* Escritorios - Área de Programación */}
      <Desk position={[-10, 0.1, -10]} color="#3b82f6" label="Dev" />
      <Desk position={[-10, 0.1, -5]} color="#3b82f6" label="Dev" />
      <Desk position={[-10, 0.1, 0]} color="#3b82f6" label="Dev" />
      
      {/* Área de UI/UX */}
      <Desk position={[10, 0.1, -10]} color="#8b5cf6" label="UI/UX" />
      <Desk position={[10, 0.1, -5]} color="#8b5cf6" label="UI/UX" />
      
      {/* Área de Frontend */}
      <Desk position={[-10, 0.1, 10]} color="#10b981" label="Frontend" />
      <Desk position={[-10, 0.1, 15]} color="#10b981" label="Frontend" />
      
      {/* Área de Administración */}
      <Desk position={[10, 0.1, 10]} color="#f59e0b" label="Admin" />
      <Desk position={[10, 0.1, 15]} color="#f59e0b" label="Admin" />

      {/* Mesa de reuniones central */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[6, 0.8, 3]} position={[0, 0.4, 0]} castShadow>
          <meshStandardMaterial color="#a855f7" />
        </Box>
      </RigidBody>

      {/* Sillas alrededor de la mesa */}
      <Chair position={[2, 0.1, 2]} />
      <Chair position={[-2, 0.1, 2]} />
      <Chair position={[2, 0.1, -2]} />
      <Chair position={[-2, 0.1, -2]} />

      {/* Plantas decorativas */}
      <Plant position={[-15, 0.1, -15]} />
      <Plant position={[15, 0.1, -15]} />
      <Plant position={[-15, 0.1, 15]} />
      <Plant position={[15, 0.1, 15]} />

      {/* Dispensador de café */}
      <CoffeeMachine position={[0, 0.1, 18]} />
    </>
  )
}

// Componente de Escritorio
const Desk = ({ position, color, label }) => {
  return (
    <group position={position}>
      {/* Mesa */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[2, 0.1, 1.5]} position={[0, 0.8, 0]} castShadow>
          <meshStandardMaterial color={color} />
        </Box>
        {/* Patas */}
        <Box args={[0.1, 0.8, 0.1]} position={[-0.9, 0.4, -0.6]} castShadow>
          <meshStandardMaterial color="#71717a" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[0.9, 0.4, -0.6]} castShadow>
          <meshStandardMaterial color="#71717a" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[-0.9, 0.4, 0.6]} castShadow>
          <meshStandardMaterial color="#71717a" />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[0.9, 0.4, 0.6]} castShadow>
          <meshStandardMaterial color="#71717a" />
        </Box>
      </RigidBody>
      
      {/* Monitor */}
      <Box args={[0.8, 0.5, 0.05]} position={[0, 1.3, -0.3]} castShadow>
        <meshStandardMaterial color="#18181b" />
      </Box>
      <Box args={[0.1, 0.2, 0.1]} position={[0, 1, -0.3]} castShadow>
        <meshStandardMaterial color="#52525b" />
      </Box>
    </group>
  )
}

// Componente de Silla
const Chair = ({ position }) => {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <group>
        {/* Asiento */}
        <Box args={[0.5, 0.1, 0.5]} position={[0, 0.5, 0]} castShadow>
          <meshStandardMaterial color="#52525b" />
        </Box>
        {/* Respaldo */}
        <Box args={[0.5, 0.5, 0.1]} position={[0, 0.8, -0.2]} castShadow>
          <meshStandardMaterial color="#52525b" />
        </Box>
        {/* Base */}
        <Cylinder args={[0.05, 0.05, 0.4]} position={[0, 0.2, 0]} castShadow>
          <meshStandardMaterial color="#27272a" />
        </Cylinder>
      </group>
    </RigidBody>
  )
}

// Componente de Planta
const Plant = ({ position }) => {
  return (
    <group position={position}>
      {/* Maceta */}
      <Cylinder args={[0.3, 0.25, 0.4]} position={[0, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#78350f" />
      </Cylinder>
      {/* Planta */}
      <Sphere args={[0.4]} position={[0, 0.6, 0]} castShadow>
        <meshStandardMaterial color="#16a34a" />
      </Sphere>
    </group>
  )
}

// Máquina de café
const CoffeeMachine = ({ position }) => {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <group>
        <Box args={[0.6, 1, 0.4]} position={[0, 0.5, 0]} castShadow>
          <meshStandardMaterial color="#27272a" />
        </Box>
        <Box args={[0.3, 0.05, 0.2]} position={[0, 0.3, 0.25]} castShadow>
          <meshStandardMaterial color="#71717a" />
        </Box>
      </group>
    </RigidBody>
  )
}
