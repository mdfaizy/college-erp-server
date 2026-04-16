// src/modules/permission/permission.repository.ts

import { AppDataSource } from "../../config/data-source";
import { Permission } from "./permission.entity";

export class PermissionRepository {
  private repo = AppDataSource.getRepository(Permission);

  async findAll() {
    return this.repo.find();
  }

  async findById(id: number) { // ✅ FIX
    return this.repo.findOne({ where: { id } });
  }

  async findByKey(key: string) {
    return this.repo.findOne({ where: { key } });
  }

  async createPermission(key: string, description?: string) {
    const exists = await this.findByKey(key);
    if (exists) {
      throw new Error("Permission already exists");
    }

    const permission = this.repo.create({ key, description });
    return this.repo.save(permission);
  }

  async updatePermission(id: number, key: string, description?: string) { // ✅ FIX
    const permission = await this.findById(id);
    if (!permission) {
      throw new Error("Permission not found");
    }

    const existing = await this.findByKey(key);
    if (existing && existing.id !== id) {
      throw new Error("Permission key must be unique");
    }

    permission.key = key;
    permission.description = description ?? undefined;

    return this.repo.save(permission);
  }

  async deletePermission(id: number) { // ✅ FIX
    const permission = await this.findById(id);
    if (!permission) {
      throw new Error("Permission not found");
    }

    await this.repo.remove(permission);
  }
}