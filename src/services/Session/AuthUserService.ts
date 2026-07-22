import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";

import authConfig from "@config/auth";

import AppError from "@errors/AppError";

import { Perfil } from "@entity/Perfil";
import { getRepository } from "typeorm";

interface IRequest {
  email: string;
  password: string;
}

interface IResponse {
  user: Perfil;
  token: string;
}

class AuthenticateUserService {
  public async execute({ email, password }: IRequest): Promise<IResponse> {
    const usersRepository = getRepository(Perfil);

    const user = await usersRepository.findOne({ where: { perEmail: email } });

    if (!user) {
      throw new AppError("Email não existe", 401);
    }

    const passwordMathced = await compare(password, user.perPwd);

    if (!passwordMathced) {
      throw new AppError("Email ou senha incorretos", 401);
    }

    // Usuario tudo ok

    const { secret, expiresIn } = authConfig.jwt;

    const token = sign({}, secret, {
      subject: user.perId.toString(),
      expiresIn,
    });

    return { user, token };
  }
}

export default AuthenticateUserService;
