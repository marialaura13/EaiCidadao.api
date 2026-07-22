import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IPerfil from "@interfaces/IPerfil";
import { Perfil } from "@entity/Perfil";
import { hash } from "bcryptjs";
import { TipoPerfil } from "@entity/TipoPerfil";
import { uploadFile } from "@middlewares/upload";
import fs from "fs";

class CreatePerfilService {
  public async index(): Promise<Perfil[] | []> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.find();
    let perfis = [];

    perfil.map((item) => {
      perfis.push({
        perId: item.perId,
        perNome: item.perNome,
        perImagem: item.perImagem,
        perEmail: item.perEmail,
        perStatus: item.perStatus,
        perLongitude: item.perLongitude,
        perLatitude: item.perLatitude,
        tipID: item.tipId,
      });
    });

    return perfis || [];
  }

  public async execute({
    per_Nome,
    per_PWD,
    per_Email,
    tip_ID,
    per_Imagem,
    imagePath,
  }): Promise<any> {
    const perfilRepository = getRepository(Perfil);
    const tipoPerfilRepository = getRepository(TipoPerfil);

    const validTipoPerfil = await tipoPerfilRepository.findOne({
      where: { tipId: tip_ID },
    });

    const exists = await perfilRepository.findOne({
      where: { perEmail: per_Email },
    });

    if (exists) {
      if (imagePath) fs.unlinkSync(imagePath);
      throw new AppError("E-mail já utilizado!");
    }

    if (!validTipoPerfil) {
      if (imagePath) fs.unlinkSync(imagePath);
      throw new AppError("Tipo de perfil inexistente!");
    }

    let Hash = await hash(per_PWD, 8);
    let newPerfil = {};

    if (per_Imagem) {
      let imagemLink = await uploadFile(imagePath, per_Imagem, "perfil");

      newPerfil = perfilRepository.create({
        perNome: per_Nome,
        perEmail: per_Email,
        perPwd: Hash,
        tipId: tip_ID,
        perStatus: 1,
        perImagem: imagemLink,
      });
    } else {
      newPerfil = perfilRepository.create({
        perNome: per_Nome,
        perEmail: per_Email,
        perPwd: Hash,
        tipId: tip_ID,
        perStatus: 1,
      });
    }
    await perfilRepository.save(newPerfil);
    return newPerfil;
  }

  public async findByID({ per_ID }: IPerfil): Promise<Perfil> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não encontrado!", 404);
    }

    return perfil;
  }
}

export default CreatePerfilService;
