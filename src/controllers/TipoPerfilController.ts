import { Request, Response } from "express";

import TipoPerfilService from "@services/TipoPerfil/CreateTipoPerfilService";

export default class TipoPerfilController {
  async create(request: Request, response: Response): Promise<Response> {
    const { tipDescricao } = request.body;

    const tipoPerfilService = new TipoPerfilService();

    const tipoPerfil = await tipoPerfilService.execute({
      tipDescricao,
    });

    return response.status(200).json(tipoPerfil);
  }

  async getAll(request: Request, response: Response): Promise<Response> {
    const tipoPerfilService = new TipoPerfilService();

    const tipoPerfil = await tipoPerfilService.findAll();

    return response.status(200).json(tipoPerfil);
  }

  async getID(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;

    const tipoPerfilService = new TipoPerfilService();
    const tipoPerfil = await tipoPerfilService.findByID({ tipID: id });
    return response.status(200).json(tipoPerfil);
  }
}
