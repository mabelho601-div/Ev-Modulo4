# Proyecto Integrador: Fundamentos de JavaScript

Este repositorio contiene una aplicación interactiva de consola desarrollada en JavaScript puro, correspondiente a la práctica integradora del Módulo 4. 

El proyecto abarca desde la captura de datos básicos del usuario hasta la manipulación de arreglos, funciones y objetos en el navegador.

---

## Funcionalidades y Estructura del Código

El script está organizado en 5 lecciones clave:

### 1. Introducción al Lenguaje (prompt y alert)
* Saludo interactivo al usuario.
* Captura del nombre mediante prompt() con un valor por defecto ("Estudiante") en caso de que la entrada esté vacía o se cancele.

### 2. Variables, Expresiones y Condicionales
* Uso de constantes para títulos de sección y mensajes formativos.
* Salidas organizadas en consola usando el carácter de salto de línea (\n) para separar secciones.

### 3. Arreglos y Ciclos (Notas de Estudiantes)
* Recorrido de un arreglo de notas con la escala chilena (1.0 a 7.0) utilizando ciclos for y while.
* Filtrado de notas aprobadas (mayores o iguales a 4.0) mediante el método de arreglos .filter().

### 4. Funciones y Calculadora Interactiva
* Definición de operaciones matemáticas (sumar, restar, multiplicar, dividir) usando funciones de flecha (arrow functions).
* Manejo de errores para evitar división por cero.
* Función principal ejecutarCalculadora() que valida entradas numéricas con isNaN() y procesa las operaciones seleccionadas mediante una sentencia switch.

### 5. Objetos y Arreglos de Objetos
* Creación de un objeto estudianteEjemplo con métodos propios (obtenerPromedio y presentarse) que utilizan la palabra clave this y .reduce() para el cálculo dinámico del promedio.
* Manipulación de listas de objetos con .forEach() para listar estudiantes y .map() con operador ternario para generar reportes de aprobación/reprobación.