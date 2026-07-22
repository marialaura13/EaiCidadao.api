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

class CreateOcorrenciaService {
  public async execute({
    oco_Descricao,
    oco_Latitude,
    oco_Longitude,
    per_Id,
    cat_Id,
  }): Promise<any> {
    const perfilRepository = getRepository(Perfil);
    const categoriaRepository = getRepository(Categoria);

    const ocorrenciaRepository = getRepository(Ocorrencia);

    const validPerfil = await perfilRepository.findOne({
      where: { perId: per_Id },
    });

    if (!validPerfil) {
      throw new AppError("Perfil inválido!");
    }

    const exists = await categoriaRepository.findOne({
      where: { catId: cat_Id },
    });

    if (!exists) {
      throw new AppError("Categoria Inválida!");
    }

    const newOcorrencia = ocorrenciaRepository.create({
      ocoDescricao: oco_Descricao,
      ocoLatitude: oco_Latitude,
      ocoLongitude: oco_Longitude,
      ocoStatus: 1, //remover após apresentação
      ocoData: moment.utc(new Date()).add(-3, "hours").format(),
      perId: per_Id,
      catId: cat_Id,
    });

    let createOcorrencia = await ocorrenciaRepository.save(newOcorrencia);

    return createOcorrencia;
  }

  public async updateStatus({ oco_Id, oco_Status }): Promise<any> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const ocorrencia = await ocorrenciaRepository.findOne(oco_Id);

    if (!ocorrencia) {
      throw new AppError("Ocorrencia não existe!");
    }

    ocorrencia.ocoStatus = oco_Status;

    await ocorrenciaRepository.save(ocorrencia);

    return { message: "Ocorrência atualizada com sucesso" };
  }
}

export default CreateOcorrenciaService;
