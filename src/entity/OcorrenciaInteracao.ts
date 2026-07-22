import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Ocorrencia } from "./Ocorrencia";
import { Perfil } from "./Perfil";

@Index("fk_ocorrencia_like_ocorrencia1_idx", ["ocoId"], {})
@Index("fk_ocorrencia_like_perfil1_idx", ["perId"], {})
@Entity("ocorrencia_interacao", { schema: "eaicidadao" })
export class OcorrenciaInteracao {
  @PrimaryGeneratedColumn({ type: "int", name: "oci_ID" })
  ociId: number;

  @Column("int", { name: "per_ID" })
  perId: number;

  @Column("int", { name: "oco_ID" })
  ocoId: number;

  @Column("int", { name: "oci_Tipo" })
  ociTipo: number;

  @ManyToOne(
    () => Ocorrencia,
    (ocorrencia) => ocorrencia.ocorrenciaInteracaos,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "oco_ID", referencedColumnName: "ocoId" }])
  oco: Ocorrencia;

  @ManyToOne(() => Perfil, (perfil) => perfil.ocorrenciaInteracaos, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "per_ID", referencedColumnName: "perId" }])
  per: Perfil;
}
