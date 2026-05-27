import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./controllers/alumnos.controllers.js";

dotenv.config();

mongoose.connect(process.env.url_bd)
.then(() => console.log("conectado a la base de datos"))
.catch((error) => console.log(error));

const app = express();

app.use(cors());

app.listen(4000, () =>
    console.log("servidor escuchando en el puerto 4000")
);

test();


