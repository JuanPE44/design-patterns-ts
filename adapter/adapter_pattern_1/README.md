## Instrucciones para el ejercicio

Encontrarás un archivo (p. ej., `index.ts`) con lo siguiente ya definido:

1. Una interfaz `Botón` con un método `click(): void`.
2. Una función `press(button: Button)` que simula la interacción con cualquier `Botón`.
3. Una clase `OldButton` con un método `pressButton(): void`.
4. Ejemplo de uso que ilustra el problema: `OldButton` no se puede pasar directamente a la función `press`.

**Tu tarea:**

1. **Crea una nueva clase** llamada `OldButtonAdapter`.
2. Esta clase `OldButtonAdapter` debe **implementar la interfaz `Button`**.
3. `OldButtonAdapter` debe tomar una instancia de `OldButton` en su constructor.

4. Implementa el método `click()` en `OldButtonAdapter` de forma que llame al método `pressButton()` de la instancia `OldButton` que contiene.
5. En la sección de uso del ejemplo, crea una instancia de tu `OldButtonAdapter`, pasando una instancia de `OldButton` y luego pasa tu adaptador a la función `press`.

**Restricciones explícitas:**

* **NO modificar** la interfaz `Botón`.
* **NO modificar** la función `press`.
* **NO modificar** la clase `OldButton`.
* Todo tu nuevo código (el adaptador) debe estar en una clase aparte.

## Comportamiento esperado

Al implementar correctamente `OldButtonAdapter` y ejecutar tu código, deberías ver un resultado similar a este:

```
--- Uso del botón moderno ---
El sistema está presionando un botón...
ModernButton: ¡Clic!
¡Botón presionado!

--- Uso del botón antiguo (requiere adaptador) ---
Su tarea consiste en crear un adaptador para que la función 'press' pueda usar el botón antiguo.
Una vez implementado el adaptador, descomente la línea a continuación y use el suyo:
El sistema está presionando un botón...
Botón antiguo: ¡Botón presionado usando el mecanismo antiguo!
¡Botón presionado!
```
(Nota: Las tres últimas líneas solo aparecerán después de implementar y usar correctamente el adaptador).

## Reflexión

Tómese un momento para reflexionar sobre estas preguntas después de completar el ejercicio:

1. ¿Por qué el patrón Adaptador es especialmente valioso al trabajar con bibliotecas de terceros o código heredado que no se puede modificar?

2. ¿Cómo contribuye el patrón Adaptador al principio de "Abierto/Cerrado" (las entidades de software deben estar abiertas a extensiones, pero cerradas a modificaciones)?

3. ¿Se imagina otros escenarios, quizás en software real o incluso en la vida cotidiana, donde se utilice un enfoque de "adaptador" para solucionar incompatibilidades?