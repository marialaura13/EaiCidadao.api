import { Request, Response } from "express";

import CreateCategoriaService from "@services/Categoria/CreateCategoriaService";

export default class CategoriaController {
  async create(request: Request, response: Response): Promise<Response> {
    const { catDescricao, ticID } = request.body;

    const createCategoriaService = new CreateCategoriaService();

    const Categoria = await createCategoriaService.execute({
      cat_descricao: catDescricao,
      tic_id: ticID,
    });

    return response.status(200).json(Categoria);
  }

  async getID(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;

    const CategoriaService = new CreateCategoriaService();
    const categoria = await CategoriaService.findByID({ cat_id: parseInt(id) });
    return response.status(200).json(categoria);
  }

  async getAll(request: Request, response: Response): Promise<Response> {
    const CategoriaService = new CreateCategoriaService();

    const categoria = await CategoriaService.findAll();

    return response.status(200).json(categoria);
  }

  async getByTipoID(request: Request, response: Response): Promise<Response> {
    const { id } = request.body;

    const CategoriaService = new CreateCategoriaService();
    const categoria = await CategoriaService.findByTipoCategoria({ ticId: id });

    return response.status(200).json(categoria);
  }
}
