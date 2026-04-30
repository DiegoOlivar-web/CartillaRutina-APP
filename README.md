# Cartilla de Rutina - App Android

Generador de rutinas de entrenamiento para Bunker Xtreme convertido a app móvil Android usando React + Capacitor.

## Características

✅ Mismo diseño y funcionalidad que la versión web
✅ Generación de PDF en formato A4
✅ Almacenamiento local en el dispositivo Android
✅ Compartir PDFs con otras apps
✅ Interfaz responsiva y optimizada para móviles

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** o **yarn**
- **Java Development Kit (JDK)** 11 o superior
- **Android SDK** (descargable desde Android Studio)
- **Android Studio** (recomendado)

## Instalación

### 1. Navega a la carpeta del proyecto

\`\`\`bash
cd cartilla-app
\`\`\`

### 2. Instala las dependencias

\`\`\`bash
npm install
\`\`\`

### 3. Construye la aplicación web

\`\`\`bash
npm run build
\`\`\`

### 4. Agrega la plataforma Android a Capacitor

\`\`\`bash
npm run cap:add
\`\`\`

Este comando descargará las dependencias de Android y creará la carpeta \`android/\`.

### 5. Sincroniza los cambios

\`\`\`bash
npm run cap:sync
\`\`\`

## Compilación y ejecución

### Opción A: Con Android Studio (Recomendado)

1. Abre el proyecto Android:
   \`\`\`bash
   npm run cap:open
   \`\`\`
   Esto abrirá Android Studio con el proyecto \`android/\`

2. En Android Studio:
   - Selecciona un emulador o conecta un dispositivo físico
   - Haz clic en "Run" (▶️) o presiona Shift + F10

### Opción B: Desde terminal

\`\`\`bash
cd android
./gradlew assembleDebug
\`\`\`

Esto generará un APK en \`android/app/build/outputs/apk/debug/app-debug.apk\`

### Opción C: Compilar y ejecutar con un comando

\`\`\`bash
npm run cap:build
\`\`\`

## Estructura del proyecto

\`\`\`
cartilla-app/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx         # Panel de control
│   │   └── FichaRoutine.tsx    # Área de visualización de rutina
│   ├── utils/
│   │   └── pdfGenerator.ts     # Generador de PDF con Capacitor
│   ├── App.tsx                 # Componente principal
│   ├── App.css                 # Estilos
│   ├── db.ts                   # Base de datos de ejercicios
│   ├── types.ts                # Tipos TypeScript
│   └── main.tsx                # Punto de entrada
├── public/
│   └── index.html
├── package.json
├── capacitor.config.ts         # Configuración de Capacitor
└── android/                    # Proyecto Android nativo (generado)
\`\`\`

## Funcionalidades principales

### Datos del cliente
- Nombre y Apellido
- Edad
- Peso
- Tipo de entrenamiento
- Fase de entrenamiento
- Duración del programa

### Constructor de rutina
- Selecciona día (Día 1 - Día 6)
- Selecciona grupo muscular
- Selecciona ejercicio
- Define series y repeticiones
- Agrega a la rutina

### Generación de PDF
- Presiona "Imprimir Ficha"
- Se genera un PDF en formato A4
- Se guarda automáticamente en la carpeta Documents del dispositivo
- Opción para compartir con otras apps

## Solución de problemas

### Error: "Android SDK not found"
- Instala Android Studio desde https://developer.android.com/studio
- Configura las variables de entorno ANDROID_HOME y JAVA_HOME

### Error al generar APK
- Asegúrate de que Java está instalado: \`java -version\`
- Limpia el build: \`cd android && ./gradlew clean && ./gradlew assembleDebug\`

### La app no inicia en el emulador
- Reinicia el emulador
- Limpia el caché: \`npm run cap:sync\` y repite el build

## Próximas actualizaciones sugeridas

- Agregar persistencia de datos (guardar rutinas)
- Exportar e importar rutinas en JSON
- Tema oscuro
- Múltiples idiomas
- Historial de clientes

## Licencia

Proyecto privado para Bunker Xtreme

## Soporte

Para problemas o sugerencias, contacta con tu equipo de desarrollo.
