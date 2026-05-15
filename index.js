import express from "express";
import router from "./routes/routes.js";

const server =  express();

server.use(express.json());

server.get('/', (req,res)=>{
    res.send('Ruta / en servidor')
})

server.use(router);

server.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});