import { Request, Response } from "express";

import { classToPlain } from "class-transformer";

import AuthenticateUserService from "@services/Session/AuthUserService";

export default class SessionsController {
  public async create(request: Request, response: Response): Promise<Response> {
    const { email, password } = request.body;
    const authenticateUserService = new AuthenticateUserService();

    const { user, token } = await authenticateUserService.execute({
      email,
      password,
    });

    return response.json(classToPlain({ user, token }));
  }
}
