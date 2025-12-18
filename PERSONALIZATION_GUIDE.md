# 🎨 Guía de Personalización del Personaje

## Opción 1: Usar Modelos 3D Descargados (Recomendado)

### Paso 1: Descargar un Modelo
Visita cualquiera de estos sitios:

**Sitios Gratuitos:**
- **Sketchfab**: https://sketchfab.com/search?features=downloadable&type=models
  - Busca "office worker", "businessman", "employee"
  - Descarga en formato GLB o GLTF
  
- **Mixamo**: https://www.mixamo.com/
  - Personajes con animaciones incluidas
  - Perfecto para oficinistas

- **Ready Player Me**: https://readyplayer.me/
  - Crea avatares personalizados
  - Exporta como GLB

### Paso 2: Preparar el Modelo
1. Coloca el archivo `.glb` o `.gltf` en: `public/models/`
2. Ejemplo: `public/models/office-worker.glb`

### Paso 3: Modificar OfficeWorker.jsx

Reemplaza todo el contenido de `src/components/OfficeWorker.jsx` con:

```jsx
import { useGLTF } from '@react-three/drei'

export const OfficeWorker = () => {
  const { scene } = useGLTF('/models/office-worker.glb')
  
  return (
    <primitive 
      object={scene} 
      scale={1}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
      castShadow
      receiveShadow
    />
  )
}

// Precargar el modelo
useGLTF.preload('/models/office-worker.glb')
```

### Ajustar Escala y Posición
Si el personaje es muy grande o pequeño:

```jsx
<primitive 
  object={scene} 
  scale={0.5}              // Más pequeño
  position={[0, -1, 0]}    // Ajustar altura
/>
```

---

## Opción 2: Crear Tu Propio Modelo Simple

Si quieres personalizar el modelo geométrico actual:

### Cambiar Colores
En `OfficeWorker.jsx`, modifica los colores:

```jsx
// Cuerpo - camisa
<meshStandardMaterial color="#10b981" /> // Verde

// Pantalones
<meshStandardMaterial color="#dc2626" /> // Rojo

// Mochila
<meshStandardMaterial color="#f59e0b" /> // Naranja
```

### Añadir Accesorios

**Gafas:**
```jsx
{/* Gafas */}
<group position={[0, 1.65, 0.15]}>
  <Cylinder args={[0.08, 0.08, 0.01]} rotation={[0, 0, Math.PI/2]} position={[-0.08, 0, 0]}>
    <meshStandardMaterial color="#18181b" transparent opacity={0.3} />
  </Cylinder>
  <Cylinder args={[0.08, 0.08, 0.01]} rotation={[0, 0, Math.PI/2]} position={[0.08, 0, 0]}>
    <meshStandardMaterial color="#18181b" transparent opacity={0.3} />
  </Cylinder>
  <Cylinder args={[0.02, 0.02, 0.16]} rotation={[0, 0, Math.PI/2]} position={[0, 0, 0]}>
    <meshStandardMaterial color="#18181b" />
  </Cylinder>
</group>
```

**Gorra:**
```jsx
{/* Gorra */}
<Cylinder args={[0.35, 0.3, 0.15]} position={[0, 1.85, 0]}>
  <meshStandardMaterial color="#ef4444" />
</Cylinder>
<Box args={[0.5, 0.02, 0.3]} position={[0, 1.77, 0.2]}>
  <meshStandardMaterial color="#ef4444" />
</Box>
```

**Corbata:**
```jsx
{/* Corbata */}
<Box args={[0.08, 0.4, 0.02]} position={[0, 0.8, 0.21]}>
  <meshStandardMaterial color="#7c3aed" />
</Box>
```

---

## Opción 3: Usar Diferentes Modelos por Rol

Puedes crear variantes del personaje según el rol:

```jsx
// src/components/characters/Programmer.jsx
export const Programmer = () => (
  <group>
    <Box args={[0.6, 0.8, 0.4]} position={[0, 0.9, 0]}>
      <meshStandardMaterial color="#3b82f6" /> {/* Azul */}
    </Box>
    {/* Resto del cuerpo... */}
  </group>
)

// src/components/characters/Designer.jsx
export const Designer = () => (
  <group>
    <Box args={[0.6, 0.8, 0.4]} position={[0, 0.9, 0]}>
      <meshStandardMaterial color="#8b5cf6" /> {/* Morado */}
    </Box>
    {/* Resto del cuerpo... */}
  </group>
)
```

Luego en `CharacterController.jsx`:

```jsx
import { Programmer } from './characters/Programmer'
import { Designer } from './characters/Designer'

// Basado en el rol del jugador
const role = 'programmer' // Esto vendría de tu sistema de roles

<group ref={characterRef}>
  {role === 'programmer' && <Programmer />}
  {role === 'designer' && <Designer />}
  {/* ... otros roles */}
</group>
```

---

## 🎭 Añadir Animaciones (Con Modelos de Mixamo)

Si descargas un modelo animado de Mixamo:

```jsx
import { useGLTF, useAnimations } from '@react-three/drei'
import { useEffect } from 'react'

export const OfficeWorker = () => {
  const { scene, animations } = useGLTF('/models/office-worker-animated.glb')
  const { actions, mixer } = useAnimations(animations, scene)

  useEffect(() => {
    // Reproducir animación de caminar
    actions['Walking']?.play()
  }, [actions])

  return <primitive object={scene} scale={1} />
}
```

---

## 📦 Modelos Recomendados

### Para Oficinistas:

**Sketchfab (Buscar estos términos):**
- "business man low poly"
- "office worker"
- "businessman suit"
- "corporate employee"

**Mixamo (Personajes + Animaciones):**
1. Crea cuenta gratis
2. Selecciona personaje "Y Bot" o similar
3. Añade animaciones: Idle, Walking, Running
4. Descarga con "Animations in FBX"
5. Convierte FBX a GLB con: https://products.aspose.app/3d/conversion/fbx-to-glb

### Conversión de Formatos:
- **FBX → GLB**: https://products.aspose.app/3d/conversion/fbx-to-glb
- **OBJ → GLB**: https://products.aspose.app/3d/conversion/obj-to-glb

---

## ⚡ Tips de Rendimiento

1. **Optimizar modelos**: Usa modelos low-poly (menos de 10k triángulos)
2. **Comprimir texturas**: Reduce tamaño de imágenes a 1024x1024 o menos
3. **Usar GLB**: Más rápido que GLTF con archivos separados
4. **Precargar**: Usa `useGLTF.preload()` para modelos importantes

---

## 🎨 Paleta de Colores por Rol

```jsx
const ROLE_COLORS = {
  programmer: '#3b82f6',    // Azul
  uiux: '#8b5cf6',          // Morado
  frontend: '#10b981',      // Verde
  admin: '#f59e0b',         // Naranja
  marketing: '#ec4899',     // Rosa
  hr: '#14b8a6',            // Turquesa
  manager: '#ef4444',       // Rojo
}
```

---

¡Experimenta y diviértete personalizando tu personaje! 🎮
