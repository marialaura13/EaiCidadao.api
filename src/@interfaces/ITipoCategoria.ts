import ICategoria from "./ICategoria";

export default interface ITipoCategoria {
  ticID?: string;
  ticDescricao?: string;
  ticStatus?: number;
  categoria?: ICategoria;
}
