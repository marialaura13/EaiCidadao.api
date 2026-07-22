import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Perfil } from "./Perfil";

@Entity("tipo_perfil", { schema: "eaicidadao" })
export class TipoPerfil {
  @PrimaryGeneratedColumn({ type: "int", name: "tip_ID" })
  tipId: number;

  @Column("varchar", { name: "tip_Descricao", nullable: true, length: 45 })
  tipDescricao: string | null;

  @OneToMany(() => Perfil, (perfil) => perfil.tip)
  perfils: Perfil[];
}
