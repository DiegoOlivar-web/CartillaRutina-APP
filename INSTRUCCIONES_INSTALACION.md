# 🚀 GUÍA RÁPIDA DE INSTALACIÓN

## PASO 1: Verificar requisitos previos

Abre una terminal PowerShell y ejecuta estos comandos:

```powershell
node --version     # Debe ser v16 o superior
npm --version      # Debe existir
java -version      # Debe mostrar JDK instalado
```

Si alguno no funciona, descarga:
- **Node.js**: https://nodejs.org/ (LTS)
- **Java**: https://www.oracle.com/java/technologies/downloads/
- **Android Studio**: https://developer.android.com/studio

## PASO 2: Instalar la app

```powershell
# Entra a la carpeta de la app
cd "c:\Users\BUNKER XTREME\OneDrive\Documentos\Workspace\BKX\Cartilla de Rutina\cartilla-app"

# Instala las dependencias (esto toma 5-10 minutos)
npm install

# Construye la app web
npm run build

# Agrega Android a Capacitor
npm run cap:add

# Sincroniza cambios
npm run cap:sync
```

## PASO 3: Abrir en Android Studio

```powershell
npm run cap:open
```

Esto abrirá automáticamente Android Studio con el proyecto Android.

## PASO 4: Ejecutar en emulador o dispositivo

En Android Studio:

1. **Emulador**: 
   - Ve a Device Manager (lado derecho)
   - Crea un emulador Android (Pixel 4, Android 12+)
   - Haz clic en Play (▶️)
   - Espera a que inicie

2. **Dispositivo físico**:
   - Conecta tu teléfono Android por USB
   - Habilita "Depuración USB" en ajustes
   - Android Studio detectará automáticamente el dispositivo

3. **Ejecutar la app**:
   - En Android Studio, haz clic en Run (▶️ verde) o presiona Shift + F10

## PASO 5: Distribuir la app (crear APK)

Cuando tengas lista la app final:

```powershell
cd c:\Users\BUNKER XTREME\OneDrive\Documentos\Workspace\BKX\Cartilla de Rutina\cartilla-app
npm run cap:build
```

Esto genera un APK que puedes instalar en cualquier Android.

El APK se encuentra en:
`cartilla-app\android\app\build\outputs\apk\debug\app-debug.apk`

## Características de la app

✅ **Crear rutinas**: Agrega ejercicios, series y repeticiones
✅ **PDF A4**: Genera fichas en PDF automáticamente
✅ **Guardar en el dispositivo**: Los PDFs se guardan en Documentos
✅ **Compartir**: Opción para enviar PDFs por email, WhatsApp, etc.
✅ **Diseño responsive**: Optimizado para pantallas pequeñas

## ¿Necesitas ayuda?

Si algo falla:

1. **Abre una terminal en la carpeta cartilla-app**
2. **Ejecuta**: `npm run build`
3. **Luego**: `npm run cap:sync`
4. **Vuelve a abrir**: `npm run cap:open`

---

**¡La app está lista! 🎉**

Cualquier duda, consulta el README.md en la carpeta cartilla-app
