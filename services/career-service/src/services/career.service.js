import Career from "../models/career.model.js";
import slugify from "slugify";

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const createSlug = (title, jobId) => {
  const base = slugify(title || "career", { lower: true, strict: true });
  return jobId ? `${base}-${jobId}` : base;
};

export const createCareer = async (data) => {
  const slug = createSlug(data.title, data.id);

  const career = new Career({
    ...data,
    jobId: data.id,
    slug
  });

  return await career.save();
};

export const updateCareer = async (id, data) => {
  if (data.title || data.id) {
    data.slug = createSlug(data.title, data.id);
  }

  if (data.id) {
    data.jobId = data.id;
  }

  return await Career.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCareer = async (id) => {
  return await Career.findByIdAndDelete(id);
};

export const getCareers = async (page = 1, limit = 10) => {
  const pageNumber = toInt(page, 1);
  const limitNumber = toInt(limit, 10);
  const skip = (pageNumber - 1) * limitNumber;

  return await Career.find({ status: "Open" })
    .sort({ postedOn: -1, createdAt: -1 })
    .skip(skip)
    .limit(limitNumber);
};

export const getAllCareersAdmin = async () => {
  return await Career.find().sort({ postedOn: -1, createdAt: -1 });
};

export const getCareerBySlug = async (slug) => {
  return await Career.findOne({ slug, status: "Open" });
};

export const openCareer = async (id) => {
  return await Career.findByIdAndUpdate(id, { status: "Open" }, { new: true });
};

export const closeCareer = async (id) => {
  return await Career.findByIdAndUpdate(id, { status: "Closed" }, { new: true });
};
