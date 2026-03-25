import Blog from "../models/blog.model.js";
import slugify from "slugify";

export const createBlog = async (data) => {
  const slug = slugify(data.title, { lower: true, strict: true });

  const blog = new Blog({
    ...data,
    slug
  });

  return await blog.save();
};

export const updateBlog = async (id, data) => {
  if (data.title) {
    data.slug = slugify(data.title, { lower: true, strict: true });
  }

  return await Blog.findByIdAndUpdate(id, data, { new: true });
};

export const deleteBlog = async (id) => {
  return await Blog.findByIdAndDelete(id);
};

export const getBlogs = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const blogs = await Blog.find({ published: true })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return blogs;
};

export const getAllBlogsAdmin = async () => {
  return await Blog.find().sort({ createdAt: -1 });
};

export const getBlogBySlug = async (slug) => {
  return await Blog.findOne({ slug, published: true });
};

export const publishBlog = async (id) => {
  return await Blog.findByIdAndUpdate(
    id,
    {
      published: true,
      publishedAt: new Date()
    },
    { new: true }
  );
};

export const unpublishBlog = async (id) => {
  return await Blog.findByIdAndUpdate(
    id,
    {
      published: false
    },
    { new: true }
  );
};