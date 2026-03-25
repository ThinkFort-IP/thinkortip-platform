import mongoose from "mongoose";

/* CONTENT BLOCK */

const contentBlockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["paragraph", "heading"],
      required: true
    },

    text: {
      type: String,
      required: true
    },

    level: {
      type: Number,
      required: function () {
        return this.type === "heading";
      }
    }
  },
  { _id: false }
);

/* AUTHOR */

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    role: String,

    avatar: String
  },
  { _id: false }
);

/* PUBLISHED DATE */

const publishedAtSchema = new mongoose.Schema(
  {
    iso: {
      type: String
    },

    label: {
      type: String
    }
  },
  { _id: false }
);

/* BLOG */

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    description: {
      type: String
    },

    image: {
      type: String
    },

    author: {
      type: authorSchema,
      required: true
    },

    publishedAt: publishedAtSchema,

    content: {
      type: [contentBlockSchema],
      required: true
    },

    published: {
      type: Boolean,
      default: false,
      index: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Blog", blogSchema);