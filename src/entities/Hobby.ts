import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Freelancer } from "./Freelancer";

@Entity()
export class Hobby {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @ManyToOne(() => Freelancer, (freelancer) => freelancer.hobbies, {
    onDelete: "CASCADE",
  })
  freelancer!: Freelancer;
}
