import { Sphere, Box, Cylinder } from '@react-three/drei'

export const OfficeWorker = () => {
  return (
    <group position={[0, 0, 0]}>
      {/* Cuerpo */}
      <Box args={[0.6, 0.8, 0.4]} position={[0, 0.9, 0]} castShadow>
        <meshStandardMaterial color="#3b82f6" />
      </Box>

      {/* Cabeza */}
      <Sphere args={[0.3]} position={[0, 1.6, 0]} castShadow>
        <meshStandardMaterial color="#fbbf24" />
      </Sphere>

      {/* Ojos */}
      <Sphere args={[0.05]} position={[-0.1, 1.65, 0.25]} castShadow>
        <meshStandardMaterial color="#18181b" />
      </Sphere>
      <Sphere args={[0.05]} position={[0.1, 1.65, 0.25]} castShadow>
        <meshStandardMaterial color="#18181b" />
      </Sphere>

      {/* Brazos */}
      <Cylinder args={[0.08, 0.08, 0.7]} position={[-0.4, 0.9, 0]} rotation={[0, 0, 0.3]} castShadow>
        <meshStandardMaterial color="#3b82f6" />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.7]} position={[0.4, 0.9, 0]} rotation={[0, 0, -0.3]} castShadow>
        <meshStandardMaterial color="#3b82f6" />
      </Cylinder>

      {/* Piernas */}
      <Cylinder args={[0.12, 0.12, 0.6]} position={[-0.15, 0.3, 0]} castShadow>
        <meshStandardMaterial color="#1e293b" />
      </Cylinder>
      <Cylinder args={[0.12, 0.12, 0.6]} position={[0.15, 0.3, 0]} castShadow>
        <meshStandardMaterial color="#1e293b" />
      </Cylinder>

      {/* Laptop en las manos (opcional, para darle más contexto de oficina) */}
      <Box args={[0.4, 0.02, 0.3]} position={[0, 0.7, 0.2]} rotation={[-0.3, 0, 0]} castShadow>
        <meshStandardMaterial color="#71717a" />
      </Box>
      
      {/* Pantalla de laptop */}
      <Box args={[0.4, 0.25, 0.02]} position={[0, 0.85, 0.05]} rotation={[-0.3, 0, 0]} castShadow>
        <meshStandardMaterial color="#18181b" />
      </Box>

      {/* Mochila/backpack */}
      <Box args={[0.4, 0.5, 0.2]} position={[0, 0.9, -0.25]} castShadow>
        <meshStandardMaterial color="#7c3aed" />
      </Box>
    </group>
  )
}
