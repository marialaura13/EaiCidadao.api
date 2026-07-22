import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IOcorrencia from "@interfaces/IOcorrencia";
import { Perfil } from "@entity/Perfil";
import { uploadFile } from "@middlewares/upload";
import fs from "fs";
import { Ocorrencia } from "@entity/Ocorrencia";
import { Categoria } from "@entity/Categoria";
import { response } from "express";
import moment from "moment";
import { OcorrenciaInteracao } from "@entity/OcorrenciaInteracao";

class CreateOcorrenciaService {
  public async execute({ oco_Id }): Promise<any> {
    const ocorrenciaRepository = getRepository(Ocorrencia);
    const interacaoRepository = getRepository(OcorrenciaInteracao);

    const exists = ocorrenciaRepository.findOne({ where: { ocoId: oco_Id } });

    if (!exists) {
      throw new AppError("Ocorrência não existe");
    }

    if (interacaoRepository.find({ where: { ocoId: oco_Id } })) {
      await interacaoRepository.delete({ ocoId: oco_Id });
    }

    await ocorrenciaRepository.delete({ ocoId: oco_Id });

    return { message: "Ocorrência deletada com sucesso" };
  }
}

export default CreateOcorrenciaService;
