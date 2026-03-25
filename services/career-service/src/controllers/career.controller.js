import * as careerService from "../services/career.service.js";

export const createCareer = async (req, res) => {
  try {
    const career = await careerService.createCareer(req.body);
    res.status(201).json(career);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCareer = async (req, res) => {
  try {
    const career = await careerService.updateCareer(req.params.id, req.body);
    res.json(career);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCareer = async (req, res) => {
  try {
    await careerService.deleteCareer(req.params.id);
    res.json({ message: "Career deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCareers = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const careers = await careerService.getCareers(page, limit);
    res.json(careers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCareerBySlug = async (req, res) => {
  try {
    const career = await careerService.getCareerBySlug(req.params.slug);

    if (!career) {
      return res.status(404).json({ message: "Career not found" });
    }

    res.json(career);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllCareersAdmin = async (req, res) => {
  try {
    const careers = await careerService.getAllCareersAdmin();
    res.json(careers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const openCareer = async (req, res) => {
  try {
    const career = await careerService.openCareer(req.params.id);
    res.json(career);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const closeCareer = async (req, res) => {
  try {
    const career = await careerService.closeCareer(req.params.id);
    res.json(career);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
