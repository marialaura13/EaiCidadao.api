import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Categoria } from "./Categoria";
import { Perfil } from "./Perfil";
import { OcorrenciaInteracao } from "./OcorrenciaInteracao";

@Index("fk_ocorrencia_categoria1_idx", ["catId"], {})
@Index("fk_ocorrencia_perfil1_idx", ["perId"], {})
@Entity("ocorrencia", { schema: "eaicidadao" })
export class Ocorrencia {
  @PrimaryGeneratedColumn({ type: "int", name: "oco_id" })
  ocoId: number;

  @Column("varchar", { name: "oco_Longitude", nullable: true, length: 45 })
  ocoLongitude: string | null;

  @Column("varchar", { name: "oco_Latitude", nullable: true, length: 45 })
  ocoLatitude: string | null;

  @Column("varchar", { name: "oco_Descricao", nullable: true, length: 255 })
  ocoDescricao: string | null;

  @Column("int", { name: "oco_Status", nullable: true })
  ocoStatus: number | null;

  @Column("timestamp", { name: "oco_Data", nullable: true })
  ocoData: Date | null;

  @Column("int", { name: "per_ID" })
  perId: number;

  @Column("int", { name: "cat_ID" })
  catId: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.ocorrencias, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "cat_ID", referencedColumnName: "catId" }])
  cat: Categoria;

  @ManyToOne(() => Perfil, (perfil) => perfil.ocorrencias, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "per_ID", referencedColumnName: "perId" }])
  per: Perfil;

  @OneToMany(
    () => OcorrenciaInteracao,
    (ocorrenciaInteracao) => ocorrenciaInteracao.oco
  )
  ocorrenciaInteracaos: OcorrenciaInteracao[];
}
