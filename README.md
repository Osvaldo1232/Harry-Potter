# ⚡ Harry Potter Web App — JavaScript Vanilla Architecture & Guide

Una aplicación web interactiva desarrollada en **JavaScript puro (ES6+)**, CSS3 y HTML5 orientada a la exploración del universo de Harry Potter consumiendo APIs RESTful públicas.

---

## 📌 Tabla de Contenidos
- [Descripción General](#-descripción-general)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura de Software](#-arquitectura-de-software)
- [Patrones de Diseño & Principios Aplicados](#-patrones-de-diseño--principios-aplicados)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Configuración e Instalación](#-configuración-e-instalación)
- [Funcionalidades Principales](#-funcionalidades-principales)

---

## 📖 Descripción General

Este proyecto representa un catálogo web liviano y rápido que permite a los usuarios:
* **Exploración de Personajes:** Filtrado dinámico por casas (Gryffindor, Slytherin, Ravenclaw, Hufflepuff) y búsqueda interactiva por nombre.
* **Consumo Asíncrono de APIs:** Obtención en tiempo real de datos de personajes, hechizos y detalles del lore.
* **Manipulación Directa del DOM:** Renderizado dinámico de tarjetas y elementos visuales sin sobrecarga de frameworks.

---

## 🛠 Stack Tecnológico

| Categoría | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Lenguaje Base** | **JavaScript (ES6+)** | Funciones asíncronas (`async/await`), Fetch API, módulos ES6 y manipulación de arreglos. |
| **Estructura** | **HTML5** | Marcado semántico y accesible. |
| **Estilos & UI** | **CSS3 / Flexbox / Grid** | Diseño limpio, responsivo y dinámico sin dependencias externas. |
| **API Externa** | **HP-API / REST** | Fuente de datos pública para la obtención de personajes y hechizos. |

---

## 📐 Arquitectura de Software

La aplicación sigue una **Estructura Modular Basada en Componentes de JS / Servicios**:

```
                  ┌──────────────────────────────────────────┐
                  │              UI & View (HTML/CSS)        │
                  │   (Renderizado de Tarjetas, Modales)     │
                  └────────────────────┬─────────────────────┘
                                       │
                                       ▼
                  ┌──────────────────────────────────────────┐
                  │            DOM Controller (JS)           │
                  │   (Event Listeners, Manipulación DOM)    │
                  └────────────────────┬─────────────────────┘
                                       │
                                       ▼
                  ┌──────────────────────────────────────────┐
                  │            API Service (Fetch API)       │
                  │   (Peticiones HTTP, Transformación DTO)  │
                  └──────────────────────────────────────────┘
```

---

## 🧩 Patrones de Diseño & Principios Aplicados

1. **Modularidad (ES6 Modules):** Separación de la lógica de peticiones `fetch()`, el renderizado visual y la gestión de eventos en archivos `.js` independientes.
2. **Asincronía Limpia (`async/await`):** Control estructurado de promesas para el manejo de estados de carga (*loading*) y captura de errores HTTP (`try/catch`).
3. **Delegación de Eventos (Event Delegation):** Optimización del manejo de eventos en el DOM al agregar listeners centralizados a contenedores padre.
4. **Manipulación Eficiente del DOM:** Uso de `document.createElement`, `template literals` y fragmentos para minimizar el reflow y repainting del navegador.

---

## 📂 Estructura del Proyecto

```bash
Harry-Potter/
├── index.html                 # Punto de entrada de la aplicación
├── css/
│   ├── styles.css             # Estilos globales y variables
│   └── responsive.css         # Reglas de diseño responsivo
├── js/
│   ├── api.js                 # Servicio de peticiones HTTP (Fetch API)
│   ├── dom.js                 # Funciones para crear y manipular elementos del DOM
│   ├── main.js                # Control de eventos e inicialización del flujo
│   └── utils.js               # Funciones auxiliares y formateadores
└── assets/                    # Imágenes, íconos y fondos temáticos
```

---

## ⚡ Configuración e Instalación

### Requisitos Previos
No requiere un entorno Node.js o compilación previa. Solo necesitas un navegador web moderno.

### Pasos para Ejecutar

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Osvaldo1232/Harry-Potter.git
   cd Harry-Potter
   ```

2. **Ejecutar la aplicación:**
   * Abre directamente el archivo `index.html` en tu navegador de preferencia.
   * O utilízalo mediante una extensión de servidor local como **Live Server** en VS Code para soportar módulos ES6 nativos:
     ```bash
     npx live-server
     ```

---

## ✨ Funcionalidades Principales

* **Buscador en tiempo real:** Evento `input` para filtrar la lista de personajes conforme se escribe.
* **Filtros por Casa:** Botones dinámicos que ejecutan consultas filtradas.
* **Manejo de Respuestas Nulas:** Manejo preventivo para imágenes faltantes o información incompleta en la API.
