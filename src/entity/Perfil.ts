import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Ocorrencia } from "./Ocorrencia";
import { OcorrenciaInteracao } from "./OcorrenciaInteracao";
import { TipoPerfil } from "./TipoPerfil";

@Index("fk_perfil_tipo_perfil1_idx", ["tipId"], {})
@Entity("perfil", { schema: "eaicidadao" })
export class Perfil {
  @PrimaryGeneratedColumn({ type: "int", name: "per_ID" })
  perId: number;

  @Column("varchar", { name: "per_Nome", nullable: true, length: 45 })
  perNome: string | null;

  @Column("varchar", { name: "per_PWD", nullable: true, length: 255 })
  perPwd: string | null;

  @Column("varchar", { name: "per_Email", nullable: true, length: 100 })
  perEmail: string | null;

  @Column("varchar", {
    name: "per_Imagem",
    nullable: true,
    length: 255,
    default: () =>
      "https://storage.googleapis.com/download/storage/v1/b/eaicidadao-3580b.appspot.com/o/perfil%2F132b338717ac1c68948e-default-user-image.png?generation=1633395945114676&alt=media",
  })
  perImagem: string | null;

  @Column("varchar", { name: "per_DeviceID", nullable: true, length: 255 })
  perDeviceId: string | null;

  @Column("varchar", { name: "per_Longitude", nullable: true, length: 45 })
  perLongitude: string | null;

  @Column("varchar", { name: "per_Latitude", nullable: true, length: 45 })
  perLatitude: string | null;

  @Column("int", { name: "tip_ID" })
  tipId: number;

  @Column("int", { name: "per_Status", nullable: true })
  perStatus: number | null;

  @OneToMany(() => Ocorrencia, (ocorrencia) => ocorrencia.per)
  ocorrencias: Ocorrencia[];

  @OneToMany(
    () => OcorrenciaInteracao,
    (ocorrenciaInteracao) => ocorrenciaInteracao.per
  )
  ocorrenciaInteracaos: OcorrenciaInteracao[];

  @ManyToOne(() => TipoPerfil, (tipoPerfil) => tipoPerfil.perfils, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "tip_ID", referencedColumnName: "tipId" }])
  tip: TipoPerfil;
}
