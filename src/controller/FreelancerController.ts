import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Freelancer } from "../entities/Freelancer";

export class FreelancerController {
  static async create(req: Request, res: Response) {
    try {
      const repo = AppDataSource.getRepository(Freelancer);

      const freelancer = repo.create({
        username: req.body.username,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber,
        archived: req.body.archived ?? false,
        skillsets: req.body.skillsets || [],
        hobbies: req.body.hobbies || [],
      });

      const result = await repo.save(freelancer);
      res.status(201).json(result);
    } catch (err) {
      console.error("❌ Error creating freelancer:", err);
      res.status(500).json({ error: "Failed to save freelancer" });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const repo = AppDataSource.getRepository(Freelancer);
      const freelancers = await repo.find({
        relations: ["skillsets", "hobbies"],
      });
      res.json(freelancers);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch freelancers" });
    }
  }

  static async update(req: Request, res: Response) {
  try {
    // 1️⃣ Validate ID first
    if (!req.params.id) {
      return res.status(400).json({ error: "Freelancer ID is required" });
    }

    const id = parseInt(req.params.id);

    const repo = AppDataSource.getRepository(Freelancer);
    const freelancer = await repo.findOne({
      where: { id },
      relations: ["skillsets", "hobbies"],
    });

    if (!freelancer) {
      return res.status(404).json({ error: "Freelancer not found" });
    }

    repo.merge(freelancer, req.body);
    const result = await repo.save(freelancer);
    res.json(result);
  } catch (err) {
    console.error("❌ Error updating freelancer:", err);
    res.status(500).json({ error: "Failed to update freelancer" });
  }
}

static async delete(req: Request, res: Response) {
  try {
    if (!req.params.id) {
      return res.status(400).json({ error: "Freelancer ID is required" });
    }

    const id = parseInt(req.params.id);
    const repo = AppDataSource.getRepository(Freelancer);

    const result = await repo.delete(id);
    if (result.affected === 0) {
      return res.status(404).json({ error: "Freelancer not found" });
    }

    res.json({ message: "Freelancer deleted" });
  } catch (err) {
    console.error("❌ Error deleting freelancer:", err);
    res.status(500).json({ error: "Failed to delete freelancer" });
  }
}
}
