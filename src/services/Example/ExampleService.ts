import AppError from "@errors/AppError";

interface IExample {
  id: string;
  name: string;
}

class UpdateUserService {
  public async execute({ id, name }: IExample): Promise<IExample> {
    const example: IExample = {
      id,
      name,
    };

    if (!example) {
      throw new AppError("Example not found");
    }

    return example;
  }
}

export default UpdateUserService;
