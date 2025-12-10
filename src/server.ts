import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { app } from "./app";

AppDataSource.initialize().then(() => {
    console.log("Banco de dados conectado com sucesso!");

    app.listen(3000, () => {
        console.log("Servidor rodando em http://localhost:3000/api/livros");
    });
}).catch(error => {
    console.error("Erro ao conectar no banco:", error);
});