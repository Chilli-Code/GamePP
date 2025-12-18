# 📚 Índice Completo del Proyecto - Office Game

## 🎯 Descripción General

**Office Game** es un videojuego 3D multijugador donde trabajadores de oficina pueden interactuar en un espacio virtual. Construido con React Three Fiber, incluye física realista con Rapier y está preparado para funcionalidad multijugador.

---

## 📁 Estructura del Proyecto

```
office-game/
├── 📄 Archivos de Configuración
│   ├── package.json              # Dependencias del proyecto
│   ├── vite.config.js            # Configuración de Vite
│   ├── index.html                # HTML principal
│   └── .gitignore                # Archivos ignorados por Git
│
├── 🎨 Código Fuente (src/)
│   ├── main.jsx                  # Punto de entrada de React
│   ├── App.jsx                   # Componente principal
│   ├── index.css                 # Estilos globales
│   │
│   └── components/
│       ├── Experience.jsx        # Escena 3D principal
│       ├── OfficeEnvironment.jsx # Mapa de la oficina
│       ├── CharacterController.jsx # Control del jugador
│       ├── CameraController.jsx  # Cámara tercera persona
│       ├── OfficeWorker.jsx      # Modelo del personaje
│       └── Controls.jsx          # UI de controles
│
├── 📦 Modelos 3D (public/)
│   └── models/                   # Coloca aquí tus GLB/GLTF
│
├── 📖 Documentación
│   ├── README.md                 # Documentación principal
│   ├── QUICK_START.md           # Inicio rápido (5 min)
│   ├── PERSONALIZATION_GUIDE.md # Cómo cambiar el personaje
│   ├── MAP_CUSTOMIZATION_GUIDE.md # Cómo modificar el mapa
│   ├── MODELS_RESOURCES.md      # Dónde encontrar modelos 3D
│   ├── CODE_SNIPPETS.md         # Código útil y ejemplos
│   └── PROJECT_INDEX.md         # Este archivo
│
└── ⚙️ Configuración VS Code (.vscode/)
    ├── settings.json            # Configuración del editor
    └── extensions.json          # Extensiones recomendadas
```

---

## 🚀 Guías de Inicio

### Para Empezar (Elige una):

1. **⚡ Inicio Rápido** → `QUICK_START.md`
   - Instalar y ejecutar en 5 minutos
   - Primeras personalizaciones básicas
   - Lo esencial para comenzar

2. **📖 Documentación Completa** → `README.md`
   - Descripción detallada del proyecto
   - Características completas
   - Arquitectura y estructura

---

## 🎨 Guías de Personalización

### 1. Cambiar el Personaje
📄 **Archivo**: `PERSONALIZATION_GUIDE.md`

**Opciones disponibles**:
- ✅ Usar modelos 3D descargados (GLB/GLTF)
- ✅ Modificar el personaje geométrico actual
- ✅ Crear variantes por rol (Programador, Designer, etc.)
- ✅ Añadir animaciones (con Mixamo)

**Sitios recomendados**:
- Sketchfab (modelos variados)
- Mixamo (con animaciones)
- Ready Player Me (avatares personalizados)

### 2. Modificar el Mapa
📄 **Archivo**: `MAP_CUSTOMIZATION_GUIDE.md`

**Puedes modificar**:
- ✅ Tamaño de la oficina
- ✅ Áreas de trabajo (colores y distribución)
- ✅ Objetos (escritorios, sillas, decoración)
- ✅ Layouts predefinidos (Startup, Open Space, Privada)
- ✅ Iluminación personalizada

**Incluye**:
- Ejemplos de código completos
- Componentes reutilizables
- Tips de diseño

---

## 📦 Recursos y Assets

### Modelos 3D
📄 **Archivo**: `MODELS_RESOURCES.md`

**Encuentra modelos en**:
- **Sketchfab**: Mayor variedad
- **Mixamo**: Personajes + animaciones
- **Poly Pizza**: Low poly
- **Quaternius**: Packs completos
- **Ready Player Me**: Avatares personalizados

**Herramientas incluidas**:
- Conversión de formatos (FBX→GLB)
- Optimización de modelos
- Viewers online para probar

---

## 💻 Código y Extensiones

### Snippets de Código
📄 **Archivo**: `CODE_SNIPPETS.md`

**Ejemplos incluidos**:
- ✅ Sistema de roles de jugador
- ✅ Chat de voz (preparación)
- ✅ Multijugador con Socket.io
- ✅ Sistema de interacciones
- ✅ Tareas y objetivos
- ✅ Animaciones con Framer Motion

---

## 🎮 Características Actuales

### ✅ Implementado
- [x] Movimiento del personaje (WASD)
- [x] Física realista (Rapier)
- [x] Cámara tercera persona
- [x] Entorno de oficina 3D
- [x] Múltiples áreas de trabajo
- [x] Salto (Espacio)
- [x] UI de controles
- [x] Indicador de micrófono

### 🔄 Preparado para Implementar
- [ ] Sistema multijugador (Socket.io)
- [ ] Chat de voz (WebRTC)
- [ ] Sistema de roles
- [ ] Tareas y objetivos
- [ ] Interacciones con objetos
- [ ] Animaciones del personaje

---

## 🔧 Dependencias Principales

```json
{
  "@react-three/fiber": "^8.15.0",    // Renderizado 3D
  "@react-three/drei": "^9.88.0",     // Helpers 3D
  "@react-three/rapier": "^1.2.1",    // Física
  "three": "^0.158.0",                // Three.js core
  "react": "^18.2.0",                 // React
  "leva": "^0.9.35"                   // Debug UI
}
```

---

## 🎯 Roadmap Sugerido

### Fase 1: Personalización Básica (1-2 días)
1. Cambiar personaje con modelo 3D
2. Modificar colores de áreas
3. Añadir más escritorios/objetos

### Fase 2: Jugabilidad (3-5 días)
1. Sistema de roles
2. Tareas y objetivos
3. Interacciones con objetos
4. Puntuación

### Fase 3: Multijugador (1-2 semanas)
1. Backend con Socket.io
2. Sincronización de jugadores
3. Chat de voz con WebRTC
4. Sistema de salas

### Fase 4: Pulido (1 semana)
1. Animaciones suaves
2. Efectos visuales
3. Sonidos
4. Optimización de rendimiento

---

## 📊 Controles del Juego

| Tecla | Acción |
|-------|--------|
| W / ↑ | Avanzar |
| S / ↓ | Retroceder |
| A / ← | Izquierda |
| D / → | Derecha |
| Espacio | Saltar |
| V | Activar micrófono |
| Mouse | Rotar cámara |

---

## 🛠️ Comandos Útiles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Producción
npm run build        # Compilar para producción
npm run preview      # Vista previa de producción

# Mantenimiento
npm install          # Instalar dependencias
npm update           # Actualizar dependencias
```

---

## 🔍 Archivos Clave por Funcionalidad

### Movimiento del Personaje
- `src/components/CharacterController.jsx`
- Variables: `MOVE_SPEED`, `JUMP_FORCE`, `ROTATION_SPEED`

### Cámara
- `src/components/CameraController.jsx`
- Variables: `CAMERA_DISTANCE`, `CAMERA_HEIGHT`, `CAMERA_SMOOTHNESS`

### Entorno/Mapa
- `src/components/OfficeEnvironment.jsx`
- Componentes: `Desk`, `Chair`, `Plant`, `CoffeeMachine`

### Personaje
- `src/components/OfficeWorker.jsx`
- Actualmente: Modelo geométrico simple

### UI
- `src/components/Controls.jsx`
- `src/index.css`

---

## 🎨 Paleta de Colores por Área

```javascript
Programación:  #3b82f6  (Azul)
UI/UX:         #8b5cf6  (Morado)
Frontend:      #10b981  (Verde)
Administración:#f59e0b  (Naranja)
Marketing:     #ec4899  (Rosa)
HR:            #14b8a6  (Turquesa)
Gerencia:      #ef4444  (Rojo)
```

---

## 📱 Navegación Rápida

**¿Quieres...**

🚀 Empezar rápido?
→ `QUICK_START.md`

👤 Cambiar el personaje?
→ `PERSONALIZATION_GUIDE.md`

🏢 Modificar la oficina?
→ `MAP_CUSTOMIZATION_GUIDE.md`

📦 Buscar modelos 3D?
→ `MODELS_RESOURCES.md`

💻 Ver ejemplos de código?
→ `CODE_SNIPPETS.md`

📖 Leer documentación completa?
→ `README.md`

---

## 🐛 Solución de Problemas

### Problema: El juego no carga
**Solución**: 
```bash
rm -rf node_modules
npm install
npm run dev
```

### Problema: El personaje cae infinitamente
**Causa**: Suelo sin física fija
**Solución**: Verificar `type="fixed"` en RigidBody del suelo

### Problema: La cámara no sigue al personaje
**Solución**: Verificar que `CameraController` reciba `rigidBodyRef`

### Problema: Modelos no cargan
**Solución**: 
1. Verificar ruta: `/models/nombre.glb`
2. Verificar formato: GLB o GLTF
3. Precargar: `useGLTF.preload('/models/nombre.glb')`

---

## 📞 Contacto y Recursos

- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber
- **Rapier Physics**: https://rapier.rs/docs/
- **Three.js**: https://threejs.org/docs/
- **Drei Helpers**: https://github.com/pmndrs/drei

---

## 📝 Licencia

MIT License - Libre para uso personal y comercial.

---

## 🎉 ¡Bienvenido a Office Game!

Este proyecto está diseñado para ser:
- ✅ **Fácil de comenzar** (5 minutos)
- ✅ **Fácil de personalizar** (guías paso a paso)
- ✅ **Fácil de extender** (código modular)
- ✅ **Bien documentado** (múltiples guías)

**¡Diviértete creando tu oficina virtual!** 🚀

---

_Última actualización: Diciembre 2024_
_Versión: 1.0.0_
