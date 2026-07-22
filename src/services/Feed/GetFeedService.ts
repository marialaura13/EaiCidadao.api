import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { Ocorrencia } from "src/entity/Ocorrencia";

class GetPostsService {
  public async GetByRegion({ latitude, longitude }: any): Promise<any[]> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const posts: any = await ocorrenciaRepository.query(
      `select oco_id, cat_Descricao,  oco_Descricao, oco_Data, oco_status, per_Nome, per_Imagem, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=1) as Likes, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=2) as Unlike,((6371 *  acos(cos(radians(${latitude})) *cos(radians(oco_Latitude)) * cos(radians(${longitude}) - radians(oco_Longitude)) +sin(radians(${latitude})) *sin(radians(oco_Latitude))))) AS Distance from ocorrencia oco_int inner join perfil using(per_ID) inner join categoria using (cat_ID) where oco_int.oco_status>=1 HAVING Distance <=3 order by oco_Data desc;`
    );

    let post = [];

    posts.map((item) => {
      post.push({
        foto: item.per_Imagem,
        nome: item.per_Nome,
        data: item.oco_Data,
        ocorrencia_id: item.oco_id,
        status: item.oco_status,
        categoria: item.cat_Descricao,
        descricao: item.oco_Descricao,
        likes: item.Likes ? item.Likes : 0,
        unlikes: item.Unlike ? item.Unlike : 0,
      });
    });

    return await post;
  }

  public async GetByOcorrenciaID({ id }: any): Promise<any[]> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const posts: any = await ocorrenciaRepository.query(
      `select oco_id, cat_Descricao,  oco_Descricao, oco_Data, per_Nome, per_Imagem, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=1) as Likes, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=2) as Unlike from ocorrencia oco_int inner join perfil using(per_ID) inner join categoria using (cat_ID) where oco_int.oco_id = ${id};`
    );

    let post = [];

    posts.map((item) => {
      post.push({
        foto: item.per_Imagem,
        nome: item.per_Nome,
        data: item.oco_Data,
        ocorrencia_id: item.oco_id,
        categoria: item.cat_Descricao,
        descricao: item.oco_Descricao,
        likes: item.Likes ? item.Likes : 0,
        unlikes: item.Unlike ? item.Unlike : 0,
      });
    });

    return await post;
  }

  public async GetGeral(): Promise<any[]> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const posts: any = await ocorrenciaRepository.query(
      `select oco_id, cat_Descricao, oco_Status,  oco_Descricao, oco_Data, per_Nome, per_Imagem, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=1) as Likes, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=2) as Unlike from ocorrencia oco_int inner join perfil using(per_ID) inner join categoria using (cat_ID) where oco_int.oco_status>=1 order by oco_Data desc;`
    );

    let post = [];

    posts.map((item) => {
      post.push({
        foto: item.per_Imagem,
        nome: item.per_Nome,
        data: item.oco_Data,
        ocorrencia_id: item.oco_id,
        status: item.oco_Status,
        categoria: item.cat_Descricao,
        descricao: item.oco_Descricao,
        likes: item.Likes ? item.Likes : 0,
        unlikes: item.Unlike ? item.Unlike : 0,
      });
    });

    return await post;
  }

  public async GetTop10(): Promise<any[]> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const posts: any = await ocorrenciaRepository.query(
      `select oco_id, cat_Descricao, oco_Status,  oco_Descricao, oco_Data, per_Nome, per_Imagem, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=1) as Likes, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=2) as Unlike from ocorrencia oco_int inner join perfil using(per_ID) inner join categoria using (cat_ID) where oco_int.oco_status>=1 order by Likes desc limit 10;`
    );

    let post = [];

    posts.map((item) => {
      post.push({
        foto: item.per_Imagem,
        nome: item.per_Nome,
        data: item.oco_Data,
        ocorrencia_id: item.oco_id,
        status: item.oco_Status,
        categoria: item.cat_Descricao,
        descricao: item.oco_Descricao,
        likes: item.Likes ? item.Likes : 0,
        unlikes: item.Unlike ? item.Unlike : 0,
      });
    });

    return await post;
  }

  public async GetByPerfilID({ id }: any): Promise<any[]> {
    const ocorrenciaRepository = getRepository(Ocorrencia);

    const posts: any = await ocorrenciaRepository.query(
      `select *, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=1) as Likes, (select count(*) from ocorrencia_interacao where oco_id= oco_int.oco_id and oci_tipo=2) as Unlike from ocorrencia oco_int inner join perfil using(per_ID) inner join categoria using (cat_ID) where per_id = ${id};`
    );

    let post = [];

    posts.map((item) => {
      post.push({
        foto: item.per_Imagem,
        nome: item.per_Nome,
        data: item.oco_Data,
        ocorrencia_id: item.oco_id,
        categoria: item.cat_Descricao,
        descricao: item.oco_Descricao,
        status: item.oco_Status,
        likes: item.Likes ? item.Likes : 0,
        unlikes: item.Unlike ? item.Unlike : 0,
      });
    });

    return await post;
  }
}

export default GetPostsService;
