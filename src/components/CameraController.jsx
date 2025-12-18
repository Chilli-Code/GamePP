import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const CAMERA_DISTANCE = 8
const CAMERA_HEIGHT = 4
const CAMERA_SMOOTHNESS = 0.1

export const CameraController = ({ target }) => {
  const { camera } = useThree()
  const mousePosition = useRef({ x: 0, y: 0 })
  const currentAngle = useRef({ horizontal: 0, vertical: 0.3 })

  useEffect(() => {
    const handleMouseMove = (event) => {
      mousePosition.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mousePosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        const touch = event.touches[0]
        mousePosition.current.x = (touch.clientX / window.innerWidth) * 2 - 1
        mousePosition.current.y = -(touch.clientY / window.innerHeight) * 2 + 1
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  useFrame(() => {
    if (!target.current) return

    const targetPosition = target.current.translation()

    // Calcular ángulos basados en la posición del mouse
    const targetHorizontalAngle = mousePosition.current.x * Math.PI * 0.5
    const targetVerticalAngle = Math.max(
      0.1,
      Math.min(Math.PI / 3, 0.3 + mousePosition.current.y * 0.3)
    )

    // Suavizar la transición de los ángulos
    currentAngle.current.horizontal = THREE.MathUtils.lerp(
      currentAngle.current.horizontal,
      targetHorizontalAngle,
      CAMERA_SMOOTHNESS
    )
    currentAngle.current.vertical = THREE.MathUtils.lerp(
      currentAngle.current.vertical,
      targetVerticalAngle,
      CAMERA_SMOOTHNESS
    )

    // Calcular posición de la cámara
    const cameraX =
      targetPosition.x +
      Math.sin(currentAngle.current.horizontal) * CAMERA_DISTANCE * Math.cos(currentAngle.current.vertical)
    const cameraY = targetPosition.y + Math.sin(currentAngle.current.vertical) * CAMERA_DISTANCE + CAMERA_HEIGHT
    const cameraZ =
      targetPosition.z +
      Math.cos(currentAngle.current.horizontal) * CAMERA_DISTANCE * Math.cos(currentAngle.current.vertical)

    // Suavizar movimiento de la cámara
    camera.position.lerp(new THREE.Vector3(cameraX, cameraY, cameraZ), CAMERA_SMOOTHNESS)

    // Mirar al objetivo
    const lookAtTarget = new THREE.Vector3(
      targetPosition.x,
      targetPosition.y + 1.5,
      targetPosition.z
    )
    camera.lookAt(lookAtTarget)
  })

  return null
}
