# 🛒 Carrito de Compras - React

## 📌 Descripción

Este proyecto consiste en la maquetación de un **carrito de compras** desarrollado con **React** y estilizado con **Bootstrap**.  
La aplicación simula la visualización de productos y la estructura básica de una tienda online, permitiendo practicar la organización por características (*feature-based structure*) y el uso de componentes reutilizables.

Además, incluye una sección dedicada al uso de **props** en React para ilustrar cómo se transfieren datos entre componentes.

---

## ✨ Características principales

- 🛒 Visualización de productos en formato tarjetas.
- 🎨 Diseño responsive utilizando Bootstrap.
- 🧩 Uso de componentes reutilizables.
- 📦 Ejemplo práctico del uso de **props**.
- 🗂 Organización del proyecto por características.

---

## 🖥 Interfaz gráfica

La aplicación contiene:

### 🔹 Header superior
- Título del proyecto.
- Barra de búsqueda.
- Navegación.

### 🔹 Pestañas principales
- **Inicio** → visualización del carrito/productos.
- **Articles**
- **Props** → explicación y ejemplo del uso de props.

### 🔹 Tarjetas de productos
- Imagen  
- Nombre  
- Precio  
- Botón de acción  

El diseño utiliza colores oscuros y estilos Bootstrap para una apariencia moderna y clara.

---

## 🏗 Arquitectura del Proyecto

El proyecto sigue una estructura **feature-based**, facilitando la escalabilidad y el mantenimiento.

```
PROYECTO 1
└── myFirstApp
    ├── dist
    ├── node_modules
    ├── public
    │   └── img
    │       ├── auricularesBluetooth.png
    │       ├── camara.png
    │       ├── logosena.png
    │       ├── mouseinalambrico.png
    │       ├── react.svg
    │       ├── smartWatch.png
    │       ├── ssd.png
    │       ├── teclado.png
    │       └── vite.svg
    │
    ├── src
    │   ├── features
    │   │   ├── layout
    │   │   │   └── components
    │   │   │       ├── Article.jsx
    │   │   │       ├── Content.jsx
    │   │   │       ├── Footer.jsx
    │   │   │       ├── Header.jsx
    │   │   │       └── Props.jsx
    │   │   ├── hooks
    │   │   ├── pages
    │   │   └── products
    │   │
    │   ├── shared
    │   │   ├── components
    │   │   └── styles
    │   │       ├── App.css
    │   │       └── index.css
    │   │
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── Routes.jsx
    │
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── README.md
    └── vite.config.js

```


---

## ⚛️ Uso de Props (Sección educativa)

La pestaña **Props** muestra cómo los componentes pueden recibir datos dinámicos.

### ¿Qué son los props?
Los *props* (properties) permiten pasar información de un componente padre a un componente hijo, haciendo la interfaz dinámica y reutilizable.

### Ejemplo básico

```jsx
<ProductCard 
  nombre="Smartwatch"
  precio={120}
  imagen="/img/smartWatch.png"
/>
```

Esto permite reutilizar el mismo componente con diferentes datos.

---

### Tecnologías utilizadas

- React
- JavaScript
- Bootstrap
- HTML5
- CSS3

## 👩‍💻 Datos del Autor

**Nombre:** Laura Sofía Ulloa Panesso
**Programa:** Análisis y Desarrollo de Software (ADSO)
