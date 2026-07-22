import { Request, Response } from "express";

import InteracaoService from "@services/OcorrenciaInteracao/CreateInteracaoService";
import GetPostsService from "@services/Feed/GetFeedService";

export default class InteracaoController {
  async create(request: Request, response: Response): Promise<Response> {
    const { oco_ID, oci_Tipo, per_ID } = request.body;

    const interacaoService = new InteracaoService();

    if (oco_ID && oci_Tipo && per_ID) {
      const interacao = await interacaoService.execute({
        oco_ID: oco_ID,
        oci_Tipo: oci_Tipo,
        per_ID: per_ID,
      });

      return response.json(interacao);
    } else {
      return response.status(500).json({ message: "Campo inválido!" });
    }
  }

  async findByOcorrenciaID(
    request: Request,
    response: Response
  ): Promise<Response> {
    const { id } = request.params;

    const findInteracaoService = new GetPostsService();

    const ocorrencia = await findInteracaoService.GetByOcorrenciaID({
      id: parseInt(id),
    });

    return response.json(ocorrencia);
  }
}
