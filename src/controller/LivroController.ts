import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Livro } from "../entity/Livro";

export class LivroController {
    private livroRepository = AppDataSource.getRepository(Livro);

    async criar(req: Request, res: Response) {
        const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;
        
        if (!titulo || !autor) {
            return res.status(400).json({ message: "Título e Autor são obrigatórios" });
        }

        const livro = this.livroRepository.create({
            titulo, autor, isbn, anoPublicacao, disponivel
        });

        await this.livroRepository.save(livro);
        return res.status(201).json(livro);
    }

    async listar(req: Request, res: Response) {
        const livros = await this.livroRepository.find();
        return res.json(livros);
    }

    async buscarPorId(req: Request, res: Response) {
        const id = parseInt(req.params.id);
        const livro = await this.livroRepository.findOneBy({ id });

        if (!livro) {
            return res.status(404).json({ message: "Livro não encontrado" });
        }
        return res.json(livro);
    }

    async atualizar(req: Request, res: Response) {
        const id = parseInt(req.params.id);
        const livro = await this.livroRepository.findOneBy({ id });

        if (!livro) {
            return res.status(404).json({ message: "Livro não encontrado" });
        }

        this.livroRepository.merge(livro, req.body);
        const results = await this.livroRepository.save(livro);
        return res.json(results);
    }

    async excluir(req: Request, res: Response) {
        const id = parseInt(req.params.id);
        const result = await this.livroRepository.delete(id);

        if (result.affected === 0) {
            return res.status(404).json({ message: "Livro não encontrado" });
        }
        return res.status(204).send();
    }
}