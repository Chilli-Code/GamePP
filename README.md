# 🏢 Office Game - Trabajo y Diversión

Un videojuego multijugador en 3D donde empleados de una oficina pueden trabajar, interactuar y distraerse. Construido con React Three Fiber y Rapier Physics.

## 🎮 Características

- **Entorno de Oficina 3D**: Espacios diferenciados para Programadores, UI/UX, Frontend y Administración
- **Control de Personaje en Tercera Persona**: Movimiento fluido con física realista
- **Sistema de Chat de Voz**: Presiona V para activar el micrófono (preparado para integración)
- **Diseño Modular**: Fácil de personalizar y extender

## 🚀 Instalación

```bash
# Instalar dependencias
npm install
# o
yarn install

# Iniciar servidor de desarrollo
npm run dev
# o
yarn dev
```

El juego se abrirá en `http://localhost:5173`

## 🎯 Controles

- **W / ↑**: Avanzar
- **S / ↓**: Retroceder
- **A / ←**: Girar izquierda
- **D / →**: Girar derecha
- **Espacio**: Saltar
- **V**: Mantener presionado para activar micrófono (voz)
- **Mouse**: Mover para rotar la cámara

## 📁 Estructura del Proyecto

```
office-game/
├── src/
│   ├── components/
│   │   ├── Experience.jsx          # Escena principal
│   │   ├── OfficeEnvironment.jsx   # Mapa de la oficina
│   │   ├── CharacterController.jsx # Control del personaje
│   │   ├── CameraController.jsx    # Cámara tercera persona
│   │   ├── OfficeWorker.jsx        # Modelo del personaje
│   │   └── Controls.jsx            # UI de controles
│   ├── App.jsx                     # Componente principal
│   ├── main.jsx                    # Punto de entrada
│   └── index.css                   # Estilos globales
├── public/
│   └── models/                     # Modelos 3D (GLB/GLTF)
├── package.json
└── vite.config.js
```

## 🔧 Personalización

### Cambiar el Personaje

El personaje actual es un modelo simple hecho con formas geométricas en `OfficeWorker.jsx`. Para usar un modelo 3D personalizado:

1. **Coloca tu modelo GLB/GLTF** en la carpeta `public/models/`
2. **Modifica `OfficeWorker.jsx`**:

```jsx
import { useGLTF } from '@react-three/drei'

export const OfficeWorker = () => {
  const { scene } = useGLTF('/models/tu-personaje.glb')
  
  return (
    <primitive 
      object={scene} 
      scale={1}
      position={[0, 0, 0]}
    />
  )
}

useGLTF.preload('/models/tu-personaje.glb')
```

### Modificar el Mapa

Edita `OfficeEnvironment.jsx` para:
- Cambiar colores de las áreas
- Añadir más escritorios
- Crear nuevas salas
- Agregar objetos decorativos

Ejemplo para añadir un nuevo escritorio:

```jsx
<Desk position={[5, 0.1, 5]} color="#ec4899" label="Marketing" />
```

### Añadir Roles de Jugadores

Modifica el array de roles en tu sistema de multijugador:

```jsx
const ROLES = {
  PROGRAMMER: { color: '#3b82f6', name: 'Programador' },
  UIUX: { color: '#8b5cf6', name: 'UI/UX Designer' },
  FRONTEND: { color: '#10b981', name: 'Frontend Dev' },
  ADMIN: { color: '#f59e0b', name: 'Administrador' },
  MARKETING: { color: '#ec4899', name: 'Marketing' },
  HR: { color: '#14b8a6', name: 'Recursos Humanos' }
}
```

## 🌐 Próximos Pasos para Multijugador

Para implementar funcionalidad multijugador real, necesitarás:

1. **WebSockets / Socket.io** para sincronización en tiempo real
2. **WebRTC** para chat de voz P2P
3. **Backend** (Node.js, Firebase, etc.) para gestión de salas

Librerías recomendadas:
- `socket.io-client` para comunicación en tiempo real
- `simple-peer` o `peerjs` para WebRTC
- `@react-three/xr` si quieres soporte VR

## 🎨 Recursos para Modelos 3D

Sitios gratuitos para descargar modelos:
- [Sketchfab](https://sketchfab.com/feed) (muchos modelos gratuitos)
- [Mixamo](https://www.mixamo.com/) (personajes con animaciones)
- [Poly Pizza](https://poly.pizza/) (modelos low-poly)
- [Quaternius](http://quaternius.com/) (packs temáticos)

## 📝 Licencia

MIT License - Siéntete libre de usar y modificar este proyecto.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de abrir issues o pull requests.

---

**¡Diviértete construyendo tu oficina virtual!** 🎉
