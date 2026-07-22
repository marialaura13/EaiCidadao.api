import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IPerfil from "@interfaces/IPerfil";
import { Perfil } from "@entity/Perfil";
import { uploadFile } from "@middlewares/upload";

class UpdatePictureService {
  public async execute({ per_ID, per_Imagem, imagePath }): Promise<any> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não existe!");
    }

    let imagemLink = await uploadFile(imagePath, per_Imagem, "perfil");

    perfil.perImagem = imagemLink;

    await perfilRepository.save(perfil);

    //await perfilRepository.createQueryBuilder().update(Perfil).set(perfil).where('perID = :id', {id: per_ID}).execute();

    return perfil;
  }
}

export default UpdatePictureService;
