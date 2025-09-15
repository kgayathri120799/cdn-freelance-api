import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Freelancer } from "./Freelancer";

@Entity()
export class Skill {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @ManyToOne(() => Freelancer, (freelancer) => freelancer.skillsets, {
    onDelete: "CASCADE",
  })
  freelancer!: Freelancer;
}
