import { Request, Response } from "express";

import ExampleService from "@services/Example/ExampleService";

export default class ExampleController {
  async create(request: Request, response: Response): Promise<Response> {
    const { id, name } = request.body;

    const exampleService = new ExampleService();

    const user = await exampleService.execute({
      id,
      name,
    });

    return response.json(user);
  }
}
