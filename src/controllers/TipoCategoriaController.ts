import { Request, Response } from "express";

import ExampleService from "@services/Example/ExampleService";
import TipoCategoriaService from "@services/TipoCategoria/CreateTipoCategoriaService";

export default class TipoCategoriaController {
  async create(request: Request, response: Response): Promise<Response> {
    const { ticDescricao } = request.body;

    const tipoCategoriaService = new TipoCategoriaService();

    const tipoCategoria = await tipoCategoriaService.execute({
      ticDescricao,
    });

    return response.status(200).json(tipoCategoria);
  }

  async getAll(request: Request, response: Response): Promise<Response> {
    const tipoCategoriaService = new TipoCategoriaService();

    const tipoCategoria = await tipoCategoriaService.findAll();

    return response.status(200).json(tipoCategoria);
  }

  async getID(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;

    const tipoCategoriaService = new TipoCategoriaService();
    const tipoCategoria = await tipoCategoriaService.findByID({ ticID: id });
    return response.status(200).json(tipoCategoria);
  }
}
