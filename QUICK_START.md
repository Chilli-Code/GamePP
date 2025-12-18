# 🚀 Inicio Rápido - Office Game

## ⚡ Instalación en 3 Pasos

### 1️⃣ Instalar Dependencias
```bash
cd office-game
npm install
```

### 2️⃣ Iniciar el Servidor
```bash
npm run dev
```

### 3️⃣ Abrir en el Navegador
Abre: `http://localhost:5173`

---

## 🎮 Primera Experiencia

Al cargar el juego verás:
- ✅ Una oficina 3D con diferentes áreas de trabajo
- ✅ Tu personaje (un trabajador de oficina simplificado)
- ✅ Controles en la esquina inferior izquierda

**Mueve el ratón** para rotar la cámara y **usa WASD** para moverte.

---

## 🔧 Primeras Personalizaciones

### Cambiar el Color de tu Personaje

Abre: `src/components/OfficeWorker.jsx`

Encuentra esta línea:
```jsx
<meshStandardMaterial color="#3b82f6" />
```

Cámbiala por:
```jsx
<meshStandardMaterial color="#10b981" /> {/* Verde */}
```

Colores sugeridos:
- `#ef4444` - Rojo
- `#8b5cf6` - Morado
- `#f59e0b` - Naranja
- `#ec4899` - Rosa

### Añadir un Escritorio

Abre: `src/components/OfficeEnvironment.jsx`

Busca la sección de escritorios y añade:
```jsx
<Desk position={[5, 0.1, 5]} color="#ec4899" label="Tu Área" />
```

---

## 📱 Estructura de Archivos Importantes

```
office-game/
├── src/
│   ├── components/
│   │   ├── OfficeWorker.jsx       ← 👤 Tu personaje
│   │   ├── OfficeEnvironment.jsx  ← 🏢 El mapa
│   │   ├── CharacterController.jsx ← 🎮 Controles
│   │   └── Controls.jsx           ← 🖥️  UI de controles
│   └── App.jsx                    ← ⚙️  Configuración
└── public/
    └── models/                    ← 📦 Pon aquí tus modelos 3D
```

---

## 🎯 Próximos Pasos

### Opción A: Cambiar el Personaje
1. Descarga un modelo 3D de Sketchfab o Mixamo
2. Guárdalo en `public/models/`
3. Sigue la guía: `PERSONALIZATION_GUIDE.md`

### Opción B: Modificar el Mapa
1. Abre `OfficeEnvironment.jsx`
2. Añade más escritorios, sillas o decoración
3. Sigue la guía: `MAP_CUSTOMIZATION_GUIDE.md`

### Opción C: Añadir Multijugador
- Implementa Socket.io para sincronización
- Añade WebRTC para chat de voz
- Tutorial recomendado: [Multiplayer Game Tutorial](https://socket.io/get-started/chat)

---

## 🐛 Problemas Comunes

### El juego no carga
```bash
# Elimina node_modules y reinstala
rm -rf node_modules
npm install
npm run dev
```

### El personaje cae infinitamente
- Verifica que el suelo tenga `type="fixed"` en RigidBody
- Revisa que el CapsuleCollider esté configurado correctamente

### La cámara no sigue al personaje
- Asegúrate que `CameraController` reciba la referencia correcta
- Verifica que `rigidBodyRef` esté definida

---

## 💡 Tips Rápidos

- **Mouse lento**: Aumenta `ROTATION_SPEED` en `CameraController.jsx`
- **Movimiento lento**: Aumenta `MOVE_SPEED` en `CharacterController.jsx`
- **Salto bajo**: Aumenta `JUMP_FORCE` en `CharacterController.jsx`

---

## 📚 Recursos Útiles

- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber
- **Rapier Physics**: https://rapier.rs/docs/
- **Drei Helpers**: https://github.com/pmndrs/drei
- **Modelos 3D**: https://sketchfab.com/feed

---

## 🤝 Ayuda

Si encuentras problemas:
1. Revisa la consola del navegador (F12)
2. Consulta las guías detalladas en el proyecto
3. Busca errores comunes en la documentación de R3F

---

**¡Disfruta creando tu oficina virtual!** 🎉

_Tiempo estimado de setup: 5 minutos_
