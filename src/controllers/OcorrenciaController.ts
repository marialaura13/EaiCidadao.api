import { Request, Response } from "express";

import CreateOcorrenciaService from "@services/Ocorrencia/CreateOcorrenciaService";

import FindOcorrenciaService from "@services/Ocorrencia/FindOcorrenciaService";
import DeleteOcorrenciaService from "@services/Ocorrencia/DeleteOcorrenciaService";

export default class OcorrenciaController {
  async create(request: Request, response: Response): Promise<Response> {
    const { descricao, latitude, longitude, perID, catID } = request.body;

    const createOcorrenciaService = new CreateOcorrenciaService();

    const ocorrencia = await createOcorrenciaService.execute({
      cat_Id: catID,
      oco_Descricao: descricao,
      oco_Latitude: latitude,
      oco_Longitude: longitude,
      per_Id: perID,
    });

    return response.json(ocorrencia);
  }

  async updateStatus(request: Request, response: Response): Promise<Response> {
    const { oco_Status } = request.body;
    const { id } = request.params;

    const createOcorrenciaService = new CreateOcorrenciaService();

    const ocorrencia = await createOcorrenciaService.updateStatus({
      oco_Id: parseInt(id),
      oco_Status: oco_Status,
    });

    return response.json(ocorrencia);
  }

  async findByID(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;

    const findOcorrenciaService = new FindOcorrenciaService();

    const ocorrencia = await findOcorrenciaService.findByID({
      oco_Id: parseInt(id),
    });

    return response.json(ocorrencia);
  }

  async findAll(request: Request, response: Response): Promise<Response> {
    const findOcorrenciaService = new FindOcorrenciaService();

    const ocorrencia = await findOcorrenciaService.findAll();

    return response.json(ocorrencia);
  }

  async findByRange(request: Request, response: Response): Promise<Response> {
    const { oco_longitude, oco_latitude } = request.body;
    let ocorrencia;

    const findOcorrenciaService = new FindOcorrenciaService();

    if (oco_longitude && oco_latitude) {
      ocorrencia = await findOcorrenciaService.findByRange({
        oco_Latitude: oco_latitude,
        oco_Longitude: oco_longitude,
      });
    }

    return response.status(200).json(ocorrencia);
  }

  async delete(request: Request, response: Response): Promise<Response> {
    const { oco_ID } = request.body;

    const deleteService = new DeleteOcorrenciaService();

    const message = await deleteService.execute({ oco_Id: oco_ID });

    return response.status(200).json(message);
  }
}
