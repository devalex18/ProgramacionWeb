import  type { Request, Response } from "express";
import { Category } from "../models/Category.ts";

export class CategoryController {
    public async createCategory (req: Request, res: Response) {
        try {
            const name = String(req.body.name);
            const description = String(req.body.description);
            if(!name || !description) {
                return res.status(400).json({ message: "name and description are required or invalid values" });
            }
            const category = await Category.create({ name, description });

            return res.status(201).json({ id: category.id, name, description });
        } 
        catch (error) {
            return res.status(500).json({ message: "Error creating category" });
        }
    }

    public async getCategory (req: Request, res: Response) {
        try {
            const limit = Number(req.query.limit ?? 10);
            const page = Number(req.query.page ?? 1);

            if(limit <= 0 || page <= 0) {
                return res.status(400);
            }

            const offset = (page - 1) * limit;
            const categories = await Category.findAll({ limit, offset });
            const total = await Category.count(Category);
            const totalPages = await Category.count(page)

            res.status(200).json({
                data: categories,
                page,
                limit,
                total,
                totalPages
            });
            } catch (error) {
            res.status(500).json({ message: "internal server error" });
            }
        }



}