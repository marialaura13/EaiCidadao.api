import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "./Categoria";

@Entity("tipo_categoria", { schema: "eaicidadao" })
export class TipoCategoria {
  @PrimaryGeneratedColumn({ type: "int", name: "tic_ID" })
  ticId: number;

  @Column("varchar", { name: "tic_Descricao", length: 45 })
  ticDescricao: string;

  @Column("int", { name: "tic_status" })
  ticStatus: number;

  @OneToMany(() => Categoria, (categoria) => categoria.tic)
  categorias: Categoria[];
}
