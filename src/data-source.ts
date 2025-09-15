import "reflect-metadata";
import { DataSource } from "typeorm";
import { Freelancer } from "./entities/Freelancer";
import { Skill } from "./entities/Skill";
import { Hobby } from "./entities/Hobby";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",       // your mysql user
  password: "",           // your mysql password
  database: "cdn_freelancer",
  synchronize: true,      // auto-create tables
  logging: true,
  entities: [Freelancer, Skill, Hobby],
  migrations: [],
  subscribers: [],
});
