import { OcorrenciaInteracao } from "@entity/OcorrenciaInteracao";
import { IOcorrenciaInteracao } from "@interfaces/IOcorrenciaInteracao";

import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { Ocorrencia } from "@entity/Ocorrencia";
import { Perfil } from "@entity/Perfil";

class CreateOcorrenciaInteracao {
  public async execute({
    oci_Tipo,
    oco_ID,
    per_ID,
  }: IOcorrenciaInteracao): Promise<any> {
    const OcorrenciaRepository = getRepository(Ocorrencia);
    const PerfilRepository = getRepository(Perfil);

    const ocorrencia = await OcorrenciaRepository.findOne({
      where: { ocoId: oco_ID },
    });
    const perfil = await PerfilRepository.findOne({ where: { perId: per_ID } });

    if (!ocorrencia) {
      throw new AppError("Ocorrência inexistente!", 404);
    }
    if (!perfil) {
      throw new AppError("Perfil não encontrado!", 404);
    }

    const resposta = await this.verifyInteracao({
      oci_Tipo,
      oco_ID,
      per_ID,
    });
    return resposta;
  }

  async verifyInteracao({
    oci_Tipo,
    oco_ID,
    per_ID,
  }: IOcorrenciaInteracao): Promise<any> {
    const InteracaoRepository = getRepository(OcorrenciaInteracao);

    const interacao = await InteracaoRepository.findOne({
      where: { perId: per_ID, ocoId: oco_ID },
    });

    if (interacao) {
      if (interacao?.ociTipo === oci_Tipo) {
        return await this.removeInteracao({ oci_ID: interacao?.ociId });
      } else {
        return await this.updateInteracao({
          oci_ID: interacao?.ociId,
          oci_Tipo: oci_Tipo,
        });
      }
    } else {
      return await this.createInteracao({ oci_Tipo, oco_ID, per_ID });
    }
  }

  async removeInteracao({ oci_ID }: IOcorrenciaInteracao): Promise<any> {
    const InteracaoRepository = getRepository(OcorrenciaInteracao);

    await InteracaoRepository.delete({ ociId: oci_ID });

    return { message: "Removido com sucesso" };
  }

  async updateInteracao({
    oci_ID,
    oci_Tipo,
  }: IOcorrenciaInteracao): Promise<any> {
    const InteracaoRepository = getRepository(OcorrenciaInteracao);

    const interacao = await InteracaoRepository.findOne({
      where: { ociId: oci_ID },
    });

    interacao.ociTipo = oci_Tipo;

    await InteracaoRepository.save(interacao);

    return { message: "Ação realizada com sucesso" };
  }

  async createInteracao({
    oci_Tipo,
    oco_ID,
    per_ID,
  }: IOcorrenciaInteracao): Promise<any> {
    const InteracaoRepository = getRepository(OcorrenciaInteracao);

    const interacao = await InteracaoRepository.create({
      ociTipo: oci_Tipo,
      ocoId: oco_ID,
      perId: per_ID,
    });

    await InteracaoRepository.save(interacao);

    return interacao;
  }
}

export default CreateOcorrenciaInteracao;
