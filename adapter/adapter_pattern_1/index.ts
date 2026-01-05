// La interfaz objetivo que espera nuestro sistema
interface Button {
  click(): void;
}

// Una función existente que trabaja con nuestra interfaz objetivo
function press(button: Button): void {
  console.log("El sistema está presionando un botón...");
  button.click();
  console.log("¡Botón presionado!");
}

// La clase existente que no podemos modificar
class OldButton {
  pressButton(): void {
    console.log("OldButton: ¡Botón presionado usando el mecanismo antiguo!");
  }
}

// --- NO MODIFICAR EL CÓDIGO SOBRE ESTA LÍNEA ---

// Ejemplo de uso (actualmente no funcionará directamente con OldButton sin un adaptador)

console.log("--- Uso de Botón Moderno ---");
const modernButton: Button = {
  click: () => console.log("ModernButton: ¡Clic!"),
};
press(modernButton);

console.log("\n--- Uso de Botón Antiguo (Necesita Adaptador) ---");
const oldButton = new OldButton();
// La siguiente línea provocaría un error de TypeScript porque OldButton
// no implementa directamente la interfaz 'Button':
// press(oldButton);

console.log(
  "\nTu tarea: crea una clase 'OldButtonAdapter' que implemente la interfaz 'Button'.",
);
console.log("Debe recibir una instancia de 'OldButton' en su constructor.");
console.log(
  "Implementa el método 'click()' en el adaptador para llamar a 'oldButton.pressButton()'.",
);
console.log("Una vez implementado, descomenta y usa las siguientes líneas:");

class OldButtonAdapter implements Button {
  constructor(private oldButton: OldButton) {}

  click(): void {
    this.oldButton.pressButton();
  }
}

// Ejemplo de cómo usar tu adaptador (descomenta y reemplaza `OldButtonAdapter` con tu clase real):
const adaptedOldButton: Button = new OldButtonAdapter(oldButton);
press(adaptedOldButton);
