import {TablaAlumnos} from "../models/alumnos.model.js" //importar la tabla alumnos para poder usarla en este archivo

TablaAlumnos.create({
    nombre: "Panfilo",
    calificacion: 5,
    Materias: "Matematicas"
})

export const test = () => consolle.log("Si se esta llamando al cosolador correctamente") //funcion de prueba para verificar que el servidor esta funcionando correctamente