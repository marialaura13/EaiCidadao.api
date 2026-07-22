import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { TipoPerfil } from "src/entity/TipoPerfil";
import ITipoPerfil from "@interfaces/ITipoPerfil";

class CreateTipoPerfilService {
  public async execute({ tipDescricao }: ITipoPerfil): Promise<ITipoPerfil> {
    const tipoPerfilRepository = getRepository(TipoPerfil);

    const exists = await tipoPerfilRepository.findOne({
      where: { tipDescricao: tipDescricao },
    });

    if (exists) {
      throw new AppError("Tipo de perfil já cadastrado");
    }

    const newTipoPerfil = tipoPerfilRepository.create({
      tipDescricao: tipDescricao,
    });

    await tipoPerfilRepository.save(newTipoPerfil);

    return newTipoPerfil;
  }

  public async findAll(): Promise<ITipoPerfil[] | []> {
    const tipoPerfilRepository = getRepository(TipoPerfil);
    const tiposdePerfil = await tipoPerfilRepository.find();

    return tiposdePerfil || [];
  }

  public async findByID({ tipID }: ITipoPerfil): Promise<ITipoPerfil> {
    const tipoPerfilRepository = getRepository(TipoPerfil);

    const tipoPerfil = await tipoPerfilRepository.findOne(tipID);

    if (!tipoPerfil) {
      throw new AppError("Tipo de usuario não encontrado", 404);
    }

    return tipoPerfil;
  }
}

export default CreateTipoPerfilService;
