import { Request, Response } from "express";

import GetFeedService from "@services/Feed/GetFeedService";

export default class ExampleController {
  async geral(request: Request, response: Response): Promise<Response> {
    const getFeedService = new GetFeedService();

    const feed = await getFeedService.GetGeral();

    return response.json(feed);
  }

  async top10(request: Request, response: Response): Promise<Response> {
    const getFeedService = new GetFeedService();

    const feed = await getFeedService.GetTop10();

    return response.json(feed);
  }

  async getByRegion(request: Request, response: Response): Promise<Response> {
    const { longitude, latitude } = request.body;
    const getFeedService = new GetFeedService();

    let feed = [];
    if (longitude && latitude) {
      feed = await getFeedService.GetByRegion({
        latitude: latitude,
        longitude: longitude,
      });

      return response.json(feed);
    } else {
      return response
        .status(404)
        .json({ message: "Localizações não disponiveis" });
    }
  }

  async getByUser(request: Request, response: Response): Promise<Response> {
    const { user_ID } = request.body;
    const getFeedService = new GetFeedService();

    let feed = [];
    if (user_ID) {
      feed = await getFeedService.GetByPerfilID({
        id: user_ID,
      });

      return response.json(feed);
    } else {
      return response.status(404).json({ message: "Usuário não disponivel" });
    }
  }
}
