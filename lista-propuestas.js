const propuestas = [
    "Mejorar el parque local",
    "Crear campaña digital",
    "Organizar una jornada de convivencia",
    "Publicar avisos comunitarios claros",
    "Crear talleres de comunicación responsable"
  ]
  console.log("Listado de propuestas comunitarias con for tradicional:")

for (let i = 0; i < propuestas.length; i = i + 1) {
  console.log("Propuesta", i + 1, ":", propuestas[i])
}

console.log("Listado de propuestas comunitarias con for...of:")

for (const propuesta of propuestas) {
  console.log("Propuesta:", propuesta)
}
console.log("Todas las propuestas fueron listadas.")