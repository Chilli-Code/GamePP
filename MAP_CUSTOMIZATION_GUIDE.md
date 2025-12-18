# 🏗️ Guía de Personalización del Mapa

## 📐 Estructura Actual de la Oficina

El mapa actual tiene:
- **Dimensiones**: 40x40 unidades
- **4 Áreas de trabajo**: Programación, UI/UX, Frontend, Administración
- **Mesa de reuniones central**
- **Decoración**: Plantas y máquina de café

---

## 🎯 Modificaciones Rápidas

### 1. Cambiar Tamaño de la Oficina

En `OfficeEnvironment.jsx`, busca:

```jsx
{/* Suelo de la oficina */}
<mesh receiveShadow position={[0, 0, 0]}>
  <boxGeometry args={[40, 0.2, 40]} /> {/* Cambia estos números */}
  <meshStandardMaterial color="#e5e5e5" />
</mesh>
```

Para una oficina más grande:
```jsx
<boxGeometry args={[60, 0.2, 60]} /> {/* 60x60 */}
```

**Importante**: Si cambias el tamaño del suelo, también ajusta las paredes:

```jsx
{/* Pared izquierda */}
<Box args={[0.5, 5, 60]} position={[-30, 2.5, 0]} />

{/* Pared derecha */}
<Box args={[0.5, 5, 60]} position={[30, 2.5, 0]} />

{/* Pared frontal */}
<Box args={[60, 5, 0.5]} position={[0, 2.5, -30]} />

{/* Pared trasera */}
<Box args={[60, 5, 0.5]} position={[0, 2.5, 30]} />
```

### 2. Añadir Nuevas Áreas de Trabajo

Copia y modifica el componente `Desk`:

```jsx
{/* Nueva Área de Testing */}
<Desk position={[-15, 0.1, -15]} color="#06b6d4" label="QA" />
<Desk position={[-15, 0.1, -10]} color="#06b6d4" label="QA" />

{/* Área de Marketing */}
<Desk position={[15, 0.1, 5]} color="#ec4899" label="Marketing" />
<Desk position={[15, 0.1, 10]} color="#ec4899" label="Marketing" />
```

### 3. Cambiar Colores de las Áreas

```jsx
const AREA_COLORS = {
  development: '#3b82f6',    // Azul
  design: '#8b5cf6',         // Morado  
  frontend: '#10b981',       // Verde
  admin: '#f59e0b',          // Naranja
  qa: '#06b6d4',            // Cyan
  marketing: '#ec4899',      // Rosa
  hr: '#14b8a6',            // Turquesa
  management: '#ef4444',     // Rojo
}
```

---

## 🏢 Layouts de Oficina Predefinidos

### Layout 1: Oficina Pequeña (Startup)

```jsx
{/* 6 escritorios en círculo */}
<Desk position={[-3, 0.1, -3]} color="#3b82f6" label="Dev" />
<Desk position={[3, 0.1, -3]} color="#3b82f6" label="Dev" />
<Desk position={[-3, 0.1, 0]} color="#8b5cf6" label="Design" />
<Desk position={[3, 0.1, 0]} color="#10b981" label="Frontend" />
<Desk position={[-3, 0.1, 3]} color="#f59e0b" label="Admin" />
<Desk position={[3, 0.1, 3]} color="#ec4899" label="Marketing" />

{/* Mesa central pequeña */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[3, 0.8, 2]} position={[0, 0.4, 0]} castShadow>
    <meshStandardMaterial color="#a855f7" />
  </Box>
</RigidBody>
```

### Layout 2: Oficina Abierta (Open Space)

```jsx
{/* Filas de escritorios */}
{Array.from({ length: 5 }).map((_, row) =>
  Array.from({ length: 4 }).map((_, col) => (
    <Desk
      key={`${row}-${col}`}
      position={[col * 3 - 4.5, 0.1, row * 3 - 6]}
      color={col % 2 === 0 ? '#3b82f6' : '#10b981'}
      label="Dev"
    />
  ))
)}
```

### Layout 3: Oficina con Salas Privadas

```jsx
{/* Sala de Desarrollo */}
<RoomWalls position={[-10, 0, -10]} size={[8, 8]} />
<Desk position={[-10, 0.1, -12]} color="#3b82f6" label="Dev" />
<Desk position={[-10, 0.1, -9]} color="#3b82f6" label="Dev" />

{/* Sala de Diseño */}
<RoomWalls position={[10, 0, -10]} size={[8, 8]} />
<Desk position={[10, 0.1, -12]} color="#8b5cf6" label="Design" />
<Desk position={[10, 0.1, -9]} color="#8b5cf6" label="Design" />

{/* Componente de paredes de sala */}
const RoomWalls = ({ position, size }) => (
  <group position={position}>
    <RigidBody type="fixed" colliders="cuboid">
      <Box args={[0.2, 3, size[1]]} position={[-size[0]/2, 1.5, 0]}>
        <meshStandardMaterial color="#f5f5f5" />
      </Box>
      <Box args={[0.2, 3, size[1]]} position={[size[0]/2, 1.5, 0]}>
        <meshStandardMaterial color="#f5f5f5" />
      </Box>
      <Box args={[size[0], 3, 0.2]} position={[0, 1.5, size[1]/2]}>
        <meshStandardMaterial color="#f5f5f5" />
      </Box>
    </RigidBody>
  </group>
)
```

---

## 🪑 Añadir Objetos Nuevos

### Sala de Reuniones Grande

```jsx
{/* Mesa de conferencias */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[8, 0.8, 3]} position={[0, 0.4, 0]} castShadow>
    <meshStandardMaterial color="#71717a" />
  </Box>
</RigidBody>

{/* Sillas alrededor - 10 sillas */}
{Array.from({ length: 5 }).map((_, i) => (
  <Chair key={`left-${i}`} position={[-4.5, 0.1, i * 1.5 - 3]} />
))}
{Array.from({ length: 5 }).map((_, i) => (
  <Chair key={`right-${i}`} position={[4.5, 0.1, i * 1.5 - 3]} />
))}
```

### Área de Descanso

```jsx
{/* Sofá */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[3, 0.6, 1]} position={[15, 0.3, 0]} castShadow>
    <meshStandardMaterial color="#3b82f6" />
  </Box>
  <Box args={[3, 0.8, 0.2]} position={[15, 0.7, -0.4]} castShadow>
    <meshStandardMaterial color="#3b82f6" />
  </Box>
</RigidBody>

{/* Mesa de centro */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[1.5, 0.5, 1]} position={[15, 0.25, 1.5]} castShadow>
    <meshStandardMaterial color="#78350f" />
  </Box>
</RigidBody>

{/* TV */}
<Box args={[2, 1.2, 0.1]} position={[15, 2, -2]} castShadow>
  <meshStandardMaterial color="#18181b" />
</Box>
```

### Cocina/Break Room

```jsx
{/* Refrigerador */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[0.8, 2, 0.8]} position={[18, 1, 15]} castShadow>
    <meshStandardMaterial color="#e5e5e5" />
  </Box>
  <Box args={[0.7, 1, 0.7]} position={[18, 1.5, 15]} castShadow>
    <meshStandardMaterial color="#3b82f6" />
  </Box>
</RigidBody>

{/* Microondas */}
<Box args={[0.6, 0.4, 0.5]} position={[16, 1, 15]} castShadow>
  <meshStandardMaterial color="#18181b" />
</Box>

{/* Contador */}
<RigidBody type="fixed" colliders="cuboid">
  <Box args={[4, 0.9, 0.8]} position={[16, 0.45, 15]} castShadow>
    <meshStandardMaterial color="#78350f" />
  </Box>
</RigidBody>
```

### Estantes con Libros

```jsx
{/* Estante */}
<RigidBody type="fixed" colliders="cuboid">
  <group position={[-18, 0, 0]}>
    {/* Estructura */}
    <Box args={[0.1, 2.5, 3]} position={[0, 1.25, 0]} castShadow>
      <meshStandardMaterial color="#78350f" />
    </Box>
    {/* Repisas */}
    {[0, 0.7, 1.4].map((y, i) => (
      <Box key={i} args={[0.3, 0.05, 3]} position={[0.1, y, 0]} castShadow>
        <meshStandardMaterial color="#78350f" />
      </Box>
    ))}
  </group>
</RigidBody>

{/* Libros decorativos */}
<Box args={[0.15, 0.25, 0.3]} position={[-17.9, 0.4, -1]} castShadow>
  <meshStandardMaterial color="#3b82f6" />
</Box>
<Box args={[0.15, 0.25, 0.3]} position={[-17.9, 0.4, -0.6]} castShadow>
  <meshStandardMaterial color="#10b981" />
</Box>
```

---

## 🎨 Decoración Adicional

### Cuadros en las Paredes

```jsx
{/* Cuadro */}
<Box args={[1.5, 1, 0.05]} position={[0, 2.5, -19.9]} castShadow>
  <meshStandardMaterial color="#f59e0b" />
</Box>
<Box args={[1.6, 1.1, 0.03]} position={[0, 2.5, -19.85]} castShadow>
  <meshStandardMaterial color="#18181b" />
</Box>
```

### Alfombras

```jsx
{/* Alfombra */}
<mesh receiveShadow position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
  <planeGeometry args={[4, 6]} />
  <meshStandardMaterial color="#7c3aed" />
</mesh>
```

### Macetas Grandes

```jsx
<Plant position={[0, 0.1, -15]} scale={2} />
```

---

## 🚪 Añadir Puertas

```jsx
const Door = ({ position, rotation = 0 }) => (
  <RigidBody type="fixed" colliders="cuboid" position={position}>
    <Box args={[1.5, 2.5, 0.1]} rotation={[0, rotation, 0]} castShadow>
      <meshStandardMaterial color="#78350f" />
    </Box>
    {/* Manija */}
    <Sphere args={[0.08]} position={[0.6, 1, 0.1]} castShadow>
      <meshStandardMaterial color="#fbbf24" />
    </Sphere>
  </RigidBody>
)

{/* Usar puerta */}
<Door position={[0, 1.25, 20]} rotation={0} />
```

---

## 💡 Iluminación Personalizada

### Luces de Techo

```jsx
{/* Array de luces de oficina */}
{Array.from({ length: 4 }).map((_, i) =>
  Array.from({ length: 4 }).map((_, j) => (
    <pointLight
      key={`${i}-${j}`}
      position={[i * 10 - 15, 4, j * 10 - 15]}
      intensity={0.5}
      distance={10}
    />
  ))
)}
```

### Lámparas de Escritorio

```jsx
<pointLight
  position={[-10, 1.5, -10]}
  intensity={0.3}
  color="#fbbf24"
  distance={3}
/>
```

---

## 📊 Tips de Diseño

1. **Espaciado**: Deja al menos 2-3 unidades entre escritorios
2. **Áreas definidas**: Usa colores consistentes por departamento
3. **Puntos de interés**: Añade áreas de descanso cada 5-6 escritorios
4. **Circulación**: Mantén pasillos de al menos 2 unidades de ancho
5. **Colisiones**: Asegúrate que todos los objetos grandes tengan RigidBody

---

## 🔧 Herramientas Útiles

### Calculadora de Posiciones
Para objetos en círculo:
```jsx
const radius = 10
const numObjects = 8
Array.from({ length: numObjects }).map((_, i) => {
  const angle = (i / numObjects) * Math.PI * 2
  return {
    x: Math.cos(angle) * radius,
    z: Math.sin(angle) * radius
  }
})
```

### Grid Helper (Para Desarrollo)
```jsx
import { Grid } from '@react-three/drei'

<Grid 
  args={[40, 40]} 
  cellSize={1} 
  cellColor="#6b7280" 
  sectionColor="#374151" 
/>
```

---

¡Experimenta y crea tu oficina ideal! 🏢✨
