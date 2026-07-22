import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { Ocorrencia } from "src/entity/Ocorrencia";
import IOcorrencia from "@interfaces/IOcorrencia";

class FindOcorrenciaService {
  public async findAll(): Promise<Ocorrencia[] | []> {
    const ocorrenciaRepository = getRepository(Ocorrencia);
    const ocorrencias = await ocorrenciaRepository.find();

    return ocorrencias || [];
  }

  public async findByID({ oco_Id }: IOcorrencia): Promise<Ocorrencia> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const ocorrencia = await ocorrenciaRepository.findOne(oco_Id, {
      relations: ["cat"],
    });

    if (!ocorrencia) {
      throw new AppError("Ocorrência não encontrada", 404);
    }

    return ocorrencia;
  }

  public async findByRange({ oco_Latitude, oco_Longitude }: any): Promise<any> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const ocorrencias = await ocorrenciaRepository.query(`SELECT *,(6371 *
        acos(
         cos(radians(${oco_Latitude})) *
         cos(radians(oco_Latitude)) *
         cos(radians(${oco_Longitude}) - radians(oco_Longitude)) +
         sin(radians(${oco_Latitude})) *
         sin(radians(oco_Latitude))
      )) AS distance
        FROM ocorrencia HAVING distance <= 3 and oco_status< 4 and oco_status >0 order by oco_Data desc;
      `);

    return ocorrencias || [];
  }
}

export default FindOcorrenciaService;
