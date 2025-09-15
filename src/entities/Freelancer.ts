import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Skill } from "./Skill";
import { Hobby } from "./Hobby";

@Entity()
export class Freelancer {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  username!: string;

  @Column()
  email!: string;

  @Column()
  phoneNumber!: string;

  @Column({ default: false })
  archived!: boolean;

  @OneToMany(() => Skill, (skill) => skill.freelancer, { cascade: true })
  skillsets!: Skill[];

  @OneToMany(() => Hobby, (hobby) => hobby.freelancer, { cascade: true })
  hobbies!: Hobby[];
}
