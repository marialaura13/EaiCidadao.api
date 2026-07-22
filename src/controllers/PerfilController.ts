import { Request, Response } from "express";
import fs from "fs";

import CreateUserService from "@services/Perfil/CreateUserService";
import UpdateLocationService from "@services/Perfil/UpdateLocationService";
import UpdateDeviceIDService from "@services/Perfil/UpdateDeviceIDService";

import UpdateUserService from "@services/Perfil/UpdateUserService";
import UpdatePictureService from "@services/Perfil/PictureService";

export default class ExampleController {
  async create(request: Request, response: Response): Promise<Response> {
    const { Nome, Pwd, Email, Tipo_perfil } = request.body;

    const createUserService = new CreateUserService();

    if (
      request.file?.mimetype === "image/jpeg" ||
      request.file?.mimetype === "image/png" ||
      request.file?.mimetype === "image/jpg" ||
      !request.file
    ) {
      const user = await createUserService.execute({
        per_Nome: Nome,
        per_PWD: Pwd,
        per_Email: Email,
        tip_ID: Tipo_perfil,
        per_Imagem: request.file?.filename,
        imagePath: request.file?.path,
      });

      return response.json(user);
    } else {
      fs.unlinkSync(request.file?.path);
      return response
        .status(500)
        .json({ message: "Formato de arquivo inválido!" });
    }
  }

  async getAll(request: Request, response: Response): Promise<Response> {
    const UserService = new CreateUserService();

    const users = await UserService.index();

    return response.status(200).json(users);
  }

  async findByID(request: Request, response: Response): Promise<Response> {
    const UserService = new CreateUserService();
    const { id } = request.params;

    const users = await UserService.findByID({ per_ID: parseInt(id) });

    return response.status(200).json(users);
  }

  async updateLocation(
    request: Request,
    response: Response
  ): Promise<Response> {
    const { latitude, longitude } = request.body;
    const { id } = request.params;
    const UserService = new UpdateLocationService();

    await UserService.execute({
      per_ID: parseInt(id),
      per_Latitude: latitude,
      per_Longitude: longitude,
    });

    return response.status(200).json({ message: "success" });
  }

  async updateDeviceID(
    request: Request,
    response: Response
  ): Promise<Response> {
    const { id } = request.params;
    const { deviceID } = request.body;
    const userService = new UpdateDeviceIDService();

    await userService.execute({
      per_ID: parseInt(id),
      per_DeviceID: deviceID,
    });

    return response.status(200).json({ message: "success" });
  }

  async updatePassword(
    request: Request,
    response: Response
  ): Promise<Response> {
    const { id } = request.params;
    const { oldPWD, newPWD } = request.body;
    const userService = new UpdateUserService();

    await userService.updatePassword({
      per_ID: parseInt(id),
      oldPWD: oldPWD,
      newPWD: newPWD,
    });

    return response.status(200).json({ message: "success" });
  }

  async updateUser(request: Request, response: Response): Promise<Response> {
    const { Nome, Pwd, Email } = request.body;
    const { id } = request.params;

    const createUserService = new UpdateUserService();

    const user = await createUserService.updateUser({
      per_ID: parseInt(id),
      per_Nome: Nome,
      per_PWD: Pwd,
      per_Email: Email,
    });

    return response.status(200).json({ message: "success" });
  }

  async updatePicture(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;

    const createUserService = new UpdatePictureService();

    if (
      request.file?.mimetype === "image/jpeg" ||
      request.file?.mimetype === "image/png" ||
      request.file?.mimetype === "image/jpg" ||
      !request.file
    ) {
      await createUserService.execute({
        per_ID: parseInt(id),
        per_Imagem: request.file?.filename,
        imagePath: request.file?.path,
      });

      return response.status(200).json({ message: "success" });
    } else {
      fs.unlinkSync(request.file?.path);
      return response
        .status(500)
        .json({ message: "Formato de arquivo inválido!" });
    }
  }
}
