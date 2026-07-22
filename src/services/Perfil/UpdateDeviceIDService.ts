import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IPerfil from "@interfaces/IPerfil";
import { Perfil } from "@entity/Perfil";
import { hash } from "bcryptjs";
import { TipoPerfil } from "@entity/TipoPerfil";

class UpdateDeviceIDService {
  public async execute({ per_ID, per_DeviceID }: IPerfil): Promise<any> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não existe!");
    }

    perfil.perDeviceId = per_DeviceID;
    await perfilRepository.save(perfil);

    //await perfilRepository.createQueryBuilder().update(Perfil).set(perfil).where('perID = :id', {id: per_ID}).execute();

    return perfil;
  }
}

export default UpdateDeviceIDService;
