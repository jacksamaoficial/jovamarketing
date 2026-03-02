# JOVAMarketing

## JSX seguro (evitar errores de parsing)

Para prevenir errores como `Unexpected character ':'` o `Expected '>' but found ...`, sigue estas reglas al escribir texto en JSX:

### 1) Evita comillas sin escapar dentro de texto JSX

- Si usas apóstrofes, escribe `&apos;` o `&#39;`
- Si usas comillas dobles visibles, escribe `&ldquo;` / `&rdquo;` o `&quot;`

Ejemplos:

```jsx
<p>Let&apos;s build something great.</p>
<p>&ldquo;Texto entre comillas&rdquo;</p>
```

### 2) Si el texto es largo, pásalo como string controlado

En props como `description`, evita mezclar demasiadas comillas internas.

```jsx
<ServiceHero
  description="Texto largo sin comillas conflictivas dentro del mismo literal."
/>
```

### 3) Usa lint como barrera antes de compilar

Este proyecto ya valida esto automáticamente:

- `npm run lint`
- `npm run build` (ejecuta lint antes de build)

Si `lint` falla por entidades no escapadas, corrige el texto JSX antes de continuar.

## Convenciones de copy (servicios)

Mantén consistencia de tono y estructura en todas las páginas de servicios:

### 1) Estructura por bloque

- `title`: beneficio principal, claro y directo.
- `subtitle`: una frase de contexto orientada a negocio.
- `description`: 2-4 frases, enfoque en problema → solución → resultado.
- `button.label`: verbo de acción + objetivo concreto.

### 2) Tono y estilo

- Voz profesional, cercana y orientada a resultados.
- Evita frases genéricas o abstractas sin valor práctico.
- Prioriza claridad sobre tecnicismos (si usas siglas, añade contexto).
- Mantén tiempos verbales consistentes en presente.

### 3) CTAs recomendados

- Usa verbos accionables: `Implementar`, `Solicitar`, `Configurar`, `Iniciar`.
- Evita CTAs ambiguos como `Más info` cuando hay una acción clara posible.
- Unifica idioma por página (todo en español o todo en inglés).

### 4) Checklist rápido antes de publicar

- ¿El `title` comunica el valor en menos de 12 palabras?
- ¿El `description` evita comillas/apóstrofes sin escapar en JSX?
- ¿El CTA expresa exactamente el siguiente paso del usuario?
- ¿El mensaje mantiene el mismo tono que el resto de servicios?
