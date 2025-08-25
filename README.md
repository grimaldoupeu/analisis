# Calculadora de Estadística Descriptiva - RIAC

Una aplicación web moderna para calcular estadísticas descriptivas a partir de tablas de frecuencias con datos agrupados.

## Características

- **Tabla de Frecuencias Interactiva**: Ingresa intervalos y frecuencias de forma dinámica
- **Cálculos Automáticos**: 
  - Frecuencias acumuladas
  - Marcas de clase
  - Media aritmética
- **Medidas de Posición**:
  - **Cuartiles**: Q₁, Q₂ (Mediana), Q₃
  - **Deciles**: D₁ a D₉
  - **Percentiles**: P₁₀, P₂₀, P₃₀, P₄₀, P₅₀, P₆₀, P₇₀, P₈₀, P₉₀
- **Resumen Estadístico**: Total de datos, media, rango intercuartílico, mediana
- **Interfaz Responsiva**: Funciona perfectamente en dispositivos móviles y de escritorio

## Instalación

1. **Clona o descarga el proyecto**
2. **Instala las dependencias**:
   ```bash
   npm install
   ```
3. **Ejecuta la aplicación**:
   ```bash
   npm start
   ```

## Cómo Usar

### 1. Ingresar Datos
- La aplicación viene con un intervalo predefinido como ejemplo
- Usa el botón "Agregar Intervalo" para añadir más intervalos
- Completa los campos:
  - **Límite inferior**: Valor mínimo del intervalo
  - **Límite superior**: Valor máximo del intervalo
  - **Frecuencia**: Número de observaciones en ese intervalo

### 2. Calcular Estadísticas
- Una vez ingresados todos los datos, haz clic en "Calcular Estadísticas"
- Los resultados se mostrarán en tarjetas organizadas por categoría

### 3. Interpretar Resultados
- **Cuartiles**: Dividen los datos en 4 partes iguales
- **Deciles**: Dividen los datos en 10 partes iguales
- **Percentiles**: Indican el valor por debajo del cual cae un porcentaje específico de los datos

## Fórmulas Utilizadas

### Para Datos Agrupados

**Media Aritmética:**
```
x̄ = Σ(xi × fi) / Σfi
```
Donde:
- xi = marca de clase del intervalo i
- fi = frecuencia del intervalo i

**Percentiles (Cuartiles, Deciles):**
```
P = Li + [(P - Fi-1) / fi] × c
```
Donde:
- Li = límite inferior del intervalo que contiene el percentil
- P = posición del percentil
- Fi-1 = frecuencia acumulada del intervalo anterior
- fi = frecuencia del intervalo que contiene el percentil
- c = amplitud del intervalo

## Ejemplo de Uso

Basado en la tabla de tu imagen:

| Intervalo | Frecuencia (fi) | Frecuencia Acumulada (Fi) |
|-----------|------------------|---------------------------|
| [20, 30[ | 20 | 20 |
| [30, 40[ | 35 | 55 |
| [40, 50[ | 50 | 105 |
| [50, 60[ | 49 | 154 |
| [60, 70[ | 25 | 179 |
| [70, 80[ | 15 | 194 |
| [80, 90] | 6 | 200 |

**Total de datos:** 200

La aplicación calculará automáticamente:
- Q₁ (25% de los datos)
- Q₂ (50% de los datos = Mediana)
- Q₃ (75% de los datos)
- Todos los deciles y percentiles solicitados

## Tecnologías Utilizadas

- **React 19**: Biblioteca de JavaScript para interfaces de usuario
- **Material-UI**: Componentes de interfaz moderna y responsive
- **CSS3**: Estilos personalizados con animaciones y gradientes

## Estructura del Proyecto

```
riac/
├── src/
│   ├── App.js          # Componente principal de la aplicación
│   ├── App.css         # Estilos personalizados
│   └── index.js        # Punto de entrada de React
├── public/             # Archivos estáticos
├── package.json        # Dependencias y scripts
└── README.md          # Este archivo
```

## Contribuir

Si encuentras algún error o quieres mejorar la aplicación:

1. Haz un fork del proyecto
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para fines educativos y comerciales.

## Contacto

Para preguntas o sugerencias sobre esta aplicación de estadística, no dudes en contactarme.

---

**¡Disfruta calculando estadísticas de forma fácil y visual! 📊✨**
