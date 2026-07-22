import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import IPerfil from "@interfaces/IPerfil";
import { Perfil } from "@entity/Perfil";
import { compare, hash } from "bcryptjs";
import { TipoPerfil } from "@entity/TipoPerfil";

class UpdateUserService {
  public async updatePassword({
    per_ID,
    newPWD,
    oldPWD,
  }: any): Promise<Perfil> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não existe!");
    }

    const passwordMathced = await compare(oldPWD, perfil.perPwd);

    if (!passwordMathced) {
      throw new AppError("Senha incorreta", 401);
    }

    let Hash = await hash(newPWD, 8);

    perfil.perPwd = Hash;

    await perfilRepository.save(perfil);

    return perfil;
  }

  public async updateUser({
    per_ID,
    per_Nome,
    per_Email,
    per_PWD,
  }: IPerfil): Promise<Perfil> {
    const perfilRepository = getRepository(Perfil);

    const perfil = await perfilRepository.findOne({ where: { perId: per_ID } });

    if (!perfil) {
      throw new AppError("Usuário não existe!", 404);
    }

    const pwdMatched = await compare(per_PWD, perfil.perPwd);

    if (!pwdMatched) {
      throw new AppError("Senha inválida!", 401);
    }

    perfil.perNome = per_Nome;
    if (perfil.perEmail !== per_Email) {
      const exists = await perfilRepository.findOne({
        where: { perEmail: per_Email },
      });

      if (exists) {
        throw new AppError("E-mail já em uso!");
      }
      perfil.perEmail = per_Email;
    }

    await perfilRepository.save(perfil);

    return perfil;
  }
}

export default UpdateUserService;
