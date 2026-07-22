import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { Categoria } from "src/entity/Categoria";
import ICategoria from "@interfaces/ICategoria";
import { TipoCategoria } from "@entity/TipoCategoria";

class CreateTipoCategoriaService {
  public async execute({
    cat_descricao,
    tic_id,
  }: ICategoria): Promise<ICategoria> {
    const CategoriaRepository = getRepository(Categoria);

    const exists = await CategoriaRepository.findOne({
      where: { catDescricao: cat_descricao, ticId: tic_id },
    });

    if (exists) {
      throw new AppError("Categoria já cadastrada");
    }

    const newCategoria = CategoriaRepository.create({
      catDescricao: cat_descricao,
      catStatus: 1,
      ticId: tic_id,
    });

    const response = await CategoriaRepository.save(newCategoria);

    let responseCorrigida: ICategoria = {
      cat_id: response.catId,
      cat_descricao: response.catDescricao,
      cat_status: response.catStatus,
      tic_id: response.ticId,
    };

    return responseCorrigida;
  }

  public async findAll(): Promise<ICategoria[] | []> {
    const CategoriaRepository = getRepository(Categoria);

    let exportCategorias: any[] = [];

    const categoria = await CategoriaRepository.find();
    categoria.map((item) => {
      exportCategorias.push({
        catID: item.catId,
        catDescricao: item.catDescricao,

        catStatus: item.catStatus === 1 ? "Ativo" : "Inativo",
      });
    });
    return exportCategorias || [];
  }

  public async findByID({ cat_id }: ICategoria): Promise<any> {
    const CategoriaRepository = getRepository(Categoria);
    const tipoCategoriaRepository = getRepository(TipoCategoria);

    const categoria = await CategoriaRepository.findOne(cat_id);
    const tipoCategoria = await tipoCategoriaRepository.findOne({
      where: { ticId: categoria.ticId },
    });

    if (!categoria) {
      throw new AppError("Tipo de categoria não encontrado", 404);
    }

    let response = {
      catId: categoria.catId,
      catDescricao: categoria.catDescricao,
      catStatus: categoria.catStatus === 1 ? "Ativo" : "Inativo",
      tipoCategoria: {
        ticId: tipoCategoria.ticId,
        ticDescricao: tipoCategoria.ticDescricao,
      },
    };

    return response;
  }

  public async findByTipoCategoria(ticId: any): Promise<any> {
    const CategoriaRepository = getRepository(Categoria);

    const categoria = await CategoriaRepository.find({
      where: {
        ticId: ticId,
      },
    });

    return categoria;
  }
}

export default CreateTipoCategoriaService;
