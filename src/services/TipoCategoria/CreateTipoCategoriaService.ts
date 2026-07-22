import AppError from "@errors/AppError";
import { getRepository } from "typeorm";
import { TipoCategoria } from "src/entity/TipoCategoria";
import ITipoCategoria from "@interfaces/ITipoCategoria";

class CreateTipoCategoriaService {
  public async execute({
    ticDescricao,
  }: ITipoCategoria): Promise<ITipoCategoria> {
    const tipoCategoriaRepository = getRepository(TipoCategoria);

    const exists = await tipoCategoriaRepository.findOne({
      where: { ticDescricao: ticDescricao },
    });

    if (exists) {
      throw new AppError("Tipo de categoria já cadastrado");
    }

    const newTipoCategoria = tipoCategoriaRepository.create({
      ticDescricao: ticDescricao,
      ticStatus: 1,
    });

    await tipoCategoriaRepository.save(newTipoCategoria);

    return newTipoCategoria;
  }

  public async findAll(): Promise<ITipoCategoria[] | []> {
    const tipoCategoriaRepository = getRepository(TipoCategoria);

    const tipoCategoria = await tipoCategoriaRepository.find({});

    return tipoCategoria || [];
  }

  public async findByID({ ticID }: ITipoCategoria): Promise<ITipoCategoria> {
    const tipoCategoriaRepository = getRepository(TipoCategoria);

    const tipoCategoria = await tipoCategoriaRepository.findOne(ticID, {
      relations: ["categorias"],
    });

    if (!tipoCategoria) {
      throw new AppError("Tipo de categoria não encontrado", 404);
    }

    return tipoCategoria;
  }
}

export default CreateTipoCategoriaService;
