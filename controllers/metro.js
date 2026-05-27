import { TablaMetropolitana } from "../models/metropolitana.models.js";

TablaMetropolitana.create({
    nombre: "Dania",
    calificacion: 5,
    materias: ["Matematicas"]
});

TablaMetropolitana.create({
    nombre: "Pepe",
    calificacion: 10,
    materias: ["Matematicas"]
});

TablaMetropolitana.create({
    nombre: "Paquita",
    calificacion: 8,
    materias: ["Matematicas"]
})

const test = () =>
    console.log("Si se esta llamando al controlador");

export default test;