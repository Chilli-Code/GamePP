# 📦 Recursos de Modelos 3D para Office Game

## 🎨 Sitios con Modelos Gratuitos

### 1. Sketchfab (Más Variedad)
**URL**: https://sketchfab.com/

**Búsquedas recomendadas**:
- "office worker low poly"
- "businessman"
- "character rigged"
- "office furniture"
- "desk"
- "computer"

**Filtros importantes**:
- ✅ Downloadable
- ✅ Free
- Formato: GLB o GLTF

**Modelos específicos recomendados**:
1. **"Low Poly Office Worker"** por varios autores
2. **"Business Man"** - Personajes con traje
3. **"Office Desk Set"** - Muebles completos
4. **"Modern Office Interior"** - Escenarios completos

### 2. Mixamo (Personajes con Animaciones)
**URL**: https://www.mixamo.com/

**Ventajas**:
- Personajes profesionales
- Animaciones incluidas (caminar, correr, idle)
- Exportación directa a FBX/GLB

**Personajes recomendados**:
- Y Bot (Básico, ideal para empezar)
- Malcolm (Estilo casual oficina)
- Amy (Personaje femenino)
- Remy (Estilo formal)

**Animaciones útiles**:
- Idle
- Walking
- Running
- Typing
- Sitting
- Standing Up

**Configuración de descarga**:
- Format: FBX for Unity
- Skin: With Skin
- Frames per second: 30
- Keyframe Reduction: None

### 3. Poly Pizza (Low Poly)
**URL**: https://poly.pizza/

**Ideal para**:
- Objetos de oficina
- Decoración
- Props simples

**Búsquedas**:
- "office"
- "desk"
- "chair"
- "computer"
- "plant"

### 4. Quaternius (Packs Completos)
**URL**: http://quaternius.com/

**Packs recomendados**:
- Ultimate Animated Characters
- City Pack
- Office Props

### 5. Ready Player Me (Avatares Personalizados)
**URL**: https://readyplayer.me/

**Cómo usar**:
1. Crea tu avatar personalizado
2. Descarga como GLB
3. Úsalo directamente en el juego

---

## 🔧 Herramientas de Conversión

### FBX → GLB
**Online**: https://products.aspose.app/3d/conversion/fbx-to-glb
**CLI**: https://github.com/facebookincubator/FBX2glTF

### OBJ → GLB
**Online**: https://products.aspose.app/3d/conversion/obj-to-glb
**Blender**: File > Export > glTF 2.0 (.glb)

### Reducir Tamaño de Modelos
**glTF-Transform**: https://gltf-transform.dev/
```bash
npm install -g @gltf-transform/cli
gltf-transform optimize input.glb output.glb
```

---

## 📋 Checklist de Modelos

### Para el Personaje:
- [ ] Tamaño apropiado (1-2 metros de altura)
- [ ] Formato GLB o GLTF
- [ ] Peso menor a 5MB
- [ ] Con rigging (si quieres animaciones)
- [ ] Texturas optimizadas (1024x1024 max)

### Para Objetos de Oficina:
- [ ] Low poly (< 5k triángulos)
- [ ] Colores planos o texturas simples
- [ ] Formato GLB
- [ ] Con colisiones apropiadas

---

## 🎨 Modelos Específicos Recomendados

### Personajes de Oficina (Sketchfab)

1. **"Office Worker Pack"**
   - Búsqueda: office worker rigged
   - Incluye: Múltiples personajes
   - Formato: GLB

2. **"Business People"**
   - Búsqueda: business person low poly
   - Ideal para: Gerentes, administradores
   - Formato: GLTF

3. **"Programmer Character"**
   - Búsqueda: programmer character
   - Estilo: Casual con laptop
   - Formato: GLB

### Muebles de Oficina

1. **"Modern Desk Set"**
   - Incluye: Escritorio, silla, monitor
   - Tamaño: Optimizado
   
2. **"Office Chair Collection"**
   - Variedad: 5+ estilos
   - Formato: GLB

3. **"Conference Room Set"**
   - Incluye: Mesa grande, sillas
   - Ideal para: Salas de reunión

### Decoración

1. **"Office Plants Pack"**
   - Variedad: 10+ plantas
   - Estilo: Low poly
   
2. **"Wall Art Collection"**
   - Cuadros y posters
   - Fácil de usar

3. **"Office Props"**
   - Incluye: Laptop, mouse, teclado, monitor
   - Detallado pero optimizado

---

## 💾 Estructura Recomendada

```
public/models/
├── characters/
│   ├── programmer.glb
│   ├── designer.glb
│   ├── manager.glb
│   └── admin.glb
├── furniture/
│   ├── desk.glb
│   ├── chair.glb
│   └── meeting-table.glb
├── props/
│   ├── laptop.glb
│   ├── monitor.glb
│   └── coffee-mug.glb
└── decorations/
    ├── plant-1.glb
    ├── plant-2.glb
    └── wall-art.glb
```

---

## 🎭 Alternativas: Crear Tus Propios Modelos

### Blender (Gratis)
**URL**: https://www.blender.org/

**Tutoriales básicos**:
- Low Poly Character: https://www.youtube.com/watch?v=W07H7xT_z1A
- Office Props: https://www.youtube.com/watch?v=vscjSB1NNBw

### Sketchup (Arquitectura)
**URL**: https://www.sketchup.com/

**Ideal para**:
- Diseño de oficinas
- Layout de espacios
- Muebles básicos

---

## 📊 Optimización de Modelos

### Reducir Polígonos
```
Objetivo:
- Personajes: < 10,000 triángulos
- Muebles: < 5,000 triángulos
- Props pequeños: < 1,000 triángulos
```

### Texturas
```
- Personajes: 1024x1024 o 2048x2048
- Muebles: 512x512 o 1024x1024
- Props: 256x256 o 512x512
```

### Formatos
- ✅ **GLB**: Todo en un archivo, más rápido
- ⚠️ **GLTF**: Archivos separados, más flexible
- ❌ **FBX**: Convertir primero a GLB
- ❌ **OBJ**: Convertir primero a GLB

---

## 🔍 Búsquedas Específicas

### En Sketchfab:
```
"office worker" +downloadable +free
"businessman rigged" +downloadable
"office furniture set" +low poly
"conference room" +free
"office interior" +downloadable
```

### En Mixamo:
```
- Busca por estilo: "Casual", "Business"
- Filtra por género y edad
- Descarga con animaciones incluidas
```

---

## ⚡ Quick Tips

1. **Siempre revisa la licencia** antes de usar modelos
2. **Credita a los autores** cuando sea requerido
3. **Prueba el modelo** en un viewer antes de importar
4. **Optimiza antes de usar** en producción
5. **Mantén backups** de los archivos originales

---

## 🌐 Viewers Online para Probar Modelos

- **Three.js Editor**: https://threejs.org/editor/
- **glTF Viewer**: https://gltf-viewer.donmccurdy.com/
- **Babylon Sandbox**: https://sandbox.babylonjs.com/

---

¡Encuentra los modelos perfectos para tu oficina virtual! 🎨✨
