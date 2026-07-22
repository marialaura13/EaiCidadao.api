import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IPerfil from "@interfaces/IPerfil";
import { Perfil } from "@entity/Perfil";
import { hash } from "bcryptjs";
import { TipoPerfil } from "@entity/TipoPerfil";

class UpdateLocationService {
  public async execute({
    per_ID,
    per_Latitude,
    per_Longitude,
  }: IPerfil): Promise<any> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não existe!");
    }

    perfil.perLatitude = per_Latitude;
    perfil.perLongitude = per_Longitude;

    await perfilRepository.save(perfil);

    return perfil;
  }
}

export default UpdateLocationService;
