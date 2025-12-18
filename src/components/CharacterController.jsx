import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { Controls_Map } from '../../App'
import * as THREE from 'three'
import { CameraController } from './CameraController'
import { OfficeWorker } from './OfficeWorker'

const MOVE_SPEED = 5
const JUMP_FORCE = 5
const ROTATION_SPEED = 3

export const CharacterController = () => {
  const rigidBodyRef = useRef()
  const characterRef = useRef()
  const [, get] = useKeyboardControls()
  
  const [isGrounded, setIsGrounded] = useState(false)
  const [rotation, setRotation] = useState(0)

  useFrame((state, delta) => {
    const { forward, back, left, right, jump } = get()
    
    if (!rigidBodyRef.current) return

    const impulse = { x: 0, y: 0, z: 0 }
    const velocity = rigidBodyRef.current.linvel()

    // Movimiento
    let moveX = 0
    let moveZ = 0

    if (forward) moveZ -= 1
    if (back) moveZ += 1
    if (left) moveX -= 1
    if (right) moveX += 1

    // Normalizar el vector de movimiento
    const length = Math.sqrt(moveX * moveX + moveZ * moveZ)
    if (length > 0) {
      moveX /= length
      moveZ /= length
    }

    // Aplicar velocidad
    impulse.x = moveX * MOVE_SPEED * delta * 100
    impulse.z = moveZ * MOVE_SPEED * delta * 100

    rigidBodyRef.current.applyImpulse(impulse, true)

    // Rotación del personaje basada en la dirección del movimiento
    if (length > 0) {
      const targetRotation = Math.atan2(moveX, moveZ)
      const currentRotation = rotation
      const diff = targetRotation - currentRotation
      
      // Normalizar la diferencia entre -PI y PI
      let normalizedDiff = ((diff + Math.PI) % (Math.PI * 2)) - Math.PI
      
      const newRotation = currentRotation + normalizedDiff * ROTATION_SPEED * delta
      setRotation(newRotation)
      
      if (characterRef.current) {
        characterRef.current.rotation.y = newRotation
      }
    }

    // Salto
    if (jump && isGrounded) {
      rigidBodyRef.current.applyImpulse({ x: 0, y: JUMP_FORCE, z: 0 }, true)
    }

    // Limitar velocidad horizontal
    const maxSpeed = MOVE_SPEED
    const horizontalSpeed = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z)
    if (horizontalSpeed > maxSpeed) {
      const scale = maxSpeed / horizontalSpeed
      rigidBodyRef.current.setLinvel(
        { x: velocity.x * scale, y: velocity.y, z: velocity.z * scale },
        true
      )
    }
  })

  // Detección de suelo
  useEffect(() => {
    const interval = setInterval(() => {
      if (rigidBodyRef.current) {
        const velocity = rigidBodyRef.current.linvel()
        setIsGrounded(Math.abs(velocity.y) < 0.1)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <RigidBody
        ref={rigidBodyRef}
        colliders={false}
        mass={1}
        type="dynamic"
        position={[0, 2, 0]}
        enabledRotations={[false, false, false]}
        linearDamping={5}
        angularDamping={5}
      >
        <CapsuleCollider args={[0.5, 0.5]} position={[0, 1, 0]} />
        
        <group ref={characterRef}>
          <OfficeWorker />
        </group>
      </RigidBody>

      <CameraController target={rigidBodyRef} />
    </>
  )
}
