import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TipoCategoria } from "./TipoCategoria";
import { Ocorrencia } from "./Ocorrencia";

@Index("fk_categoria_tipo_categoria1_idx", ["ticId"], {})
@Entity("categoria", { schema: "eaicidadao" })
export class Categoria {
  @PrimaryGeneratedColumn({ type: "int", name: "cat_ID" })
  catId: number;

  @Column("varchar", { name: "cat_Descricao", length: 255 })
  catDescricao: string;

  @Column("int", { name: "cat_Status" })
  catStatus: number;

  @Column("int", { name: "tic_ID" })
  ticId: number;

  @ManyToOne(() => TipoCategoria, (tipoCategoria) => tipoCategoria.categorias, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "tic_ID", referencedColumnName: "ticId" }])
  tic: TipoCategoria;

  @OneToMany(() => Ocorrencia, (ocorrencia) => ocorrencia.cat)
  ocorrencias: Ocorrencia[];
}
