# ⚡ Harry Potter Application — Angular Client Architecture & Guide

Una aplicación web SPA basada en Angular enfocada en explorar el universo de Harry Potter consumiendo APIs públicas, estructurada con una arquitectura moderna, reactiva e interactiva.

---

## 📌 Tabla de Contenidos
- [Descripción General](#-descripción-general)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura de Software](#-arquitectura-de-software)
- [Patrones de Diseño & Principios Aplicados](#-patrones-de-diseño--principios-aplicados)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Configuración e Instalación](#-configuración-e-instalación)
- [Scripts Disponibles](#-scripts-disponibles)
- [Estrategia de Optimización](#-estrategia-de-optimización)

---

## 📖 Descripción General

Este módulo representa la interfaz de usuario orientada al catálogo temático de Harry Potter. Permite a los usuarios:
* **Exploración de Personajes y Casas:** Filtrado dinámico y búsqueda por casas (Gryffindor, Slytherin, Ravenclaw, Hufflepuff) y atributos de personajes.
* **Detalle Interactivo:** Consulta de hechizos, varitas, patronus e información detallada de cada personaje.
* **Experiencia de Usuario Fluida:** Interfaz responsiva con respuestas visuales en tiempo real y transiciones animadas.

---

## 🛠 Stack Tecnológico

| Categoría | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Framework Client** | **Angular / Web Stack** | SPA basada en TypeScript para aplicaciones escalables. |
| **Lenguaje** | **TypeScript** | Superset de JavaScript con tipado estático y compilación segura. |
| **Flujos Asíncronos** | **RxJS** | Programación reactiva para el control de eventos HTTP, filtros y estado visual. |
| **Diseño & Estilos** | **SCSS / CSS3** | Estilos modulares estructurados y diseño responsivo adaptativo. |
| **Integración HTTP** | **HttpClient API** | Consumo optimizado y reactivo de endpoints REST (HP-API). |

---

## 📐 Arquitectura de Software

La aplicación está diseñada bajo el esquema de **Arquitectura Modular Orientada a Componentes**:

```
                  ┌──────────────────────────────────────────┐
                  │          Presentation Layer             │
                  │   (Characters, Houses, Spells, Search)  │
                  └────────────────────┬─────────────────────┘
                                       │
                                       ▼
                  ┌──────────────────────────────────────────┐
                  │            Data & Services               │
                  │   (HarryPotter Service, State Management)│
                  └────────────────────┬─────────────────────┘
                                       │
                                       ▼
                  ┌──────────────────────────────────────────┐
                  │          Core Infrastructure             │
                  │     (Interceptors, Shared UI, Pipes)    │
                  └──────────────────────────────────────────┘
```

---

## 🧩 Patrones de Diseño & Principios Aplicados

1. **Separación de Responsabilidades (SoC):** Desacoplamiento estricto entre las plantillas de vista (`HTML`), la lógica visual (`TypeScript`) y el consumo de datos (`Services`).
2. **Arquitectura Smart & Presentational Components:**
   * **Container Components:** Manejan la lógica de negocio y consumo de la API REST.
   * **UI Components:** Componentes reutilizables dedicados a la renderización visual.
3. **Programación Reactiva Asíncrona:** Uso de observables RxJS con tuberías de operadores (`map`, `filter`, `catchError`) y el pipe `async` para evitar pérdidas de memoria.

---

## 📂 Estructura del Proyecto

```bash
src/
├── app/
│   ├── core/                  # Singleton Services, HTTP Interceptors, Modelos/Interfaces
│   ├── modules/
│   │   ├── characters/        # Módulo de exploración y detalle de personajes
│   │   ├── houses/            # Módulo de información por casas de Hogwarts
│   │   └── spells/            # Módulo de catálogo de hechizos
│   │
│   ├── shared/                # Componentes reutilizables (Tarjetas, Buscador, Navbars)
│   └── app.routes.ts          # Configuración de enrutamiento y Lazy Loading
│
├── assets/                    # Recursos multimedia, logos e íconos temáticos
└── styles.scss                # Estilos base, temas y variables de SCSS
```

---

## ⚡ Configuración e Instalación

### Requisitos Previos
* **Node.js**: `>= 18.x.x`
* **npm**: `>= 9.x.x`
* **Angular CLI**: `>= 16.x.x`

### Pasos para Ejecutar

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Osvaldo1232/Harry-Potter.git
   cd Harry-Potter
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el entorno de desarrollo:**
   ```bash
   npm start
   ```
   Accede localmente a través de `http://localhost:4200/`.

---

## 🛠 Scripts Disponibles

```bash
# Servidor de desarrollo
npm start

# Compilación para producción
npm run build

# Pruebas unitarias
npm test
```

---

## 📦 Estrategia de Optimización

* **Lazy Loading:** Carga diferida de módulos para acelerar el tiempo de carga inicial (*First Contentful Paint*).
* **Control de Memoria:** Manejo automático de suscripciones mediante `async pipe` y operadores de ciclo de vida.
