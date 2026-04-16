import { CollegeRepository } from "./college.repository";

export class CollegeService {
  private collegeRepo = new CollegeRepository();

  

  async getAllColleges() {
    return await this.collegeRepo.findAll();
  }

  async getCollegeById(id: number) {
    const college = await this.collegeRepo.findById(id);

    if (!college) {
      throw new Error("College not found");
    }

    return college;
  }

  async updateCollege(id: number, data: any) {
    return await this.collegeRepo.update(id, data);
  }

  async toggleCollegeStatus(id: number) {
  const college =
    await this.collegeRepo.findById(id);

  if (!college) {
    throw new Error("College not found");
  }

  college.isActive = !college.isActive;

  return await this.collegeRepo.save(college);
}
  async deleteCollege(id: number) {
    return await this.collegeRepo.softDelete(id);
  }
}