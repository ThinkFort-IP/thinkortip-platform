import mongoose from "mongoose";

const applicationDetailsSchema = new mongoose.Schema(
  {
    applyVia: {
      type: String,
      required: true,
      trim: true
    },
    applicationDeadline: {
      type: String,
      default: "Open until filled"
    },
    hiringProcess: {
      type: String,
      required: true
    }
  },
  { _id: false }
);

const careerSchema = new mongoose.Schema(
  {
    jobId: {
      type: Number,
      required: true,
      unique: true,
      index: true
    },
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
    department: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    employmentType: {
      type: String,
      required: true
    },
    experience: {
      type: String,
      required: true
    },
    reportingTo: {
      type: String,
      required: true
    },
    summary: {
      type: String,
      required: true
    },
    responsibilities: {
      type: [String],
      default: []
    },
    requirements: {
      type: [String],
      default: []
    },
    preferredQualifications: {
      type: [String],
      default: []
    },
    keySkills: {
      type: [String],
      default: []
    },
    workEnvironment: {
      type: [String],
      default: []
    },
    benefits: {
      type: [String],
      default: []
    },
    growthOpportunities: {
      type: String,
      default: ""
    },
    applicationDetails: {
      type: applicationDetailsSchema,
      required: true
    },
    postedOn: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["Open", "Closed"],
      default: "Open",
      index: true
    }
  },
  {
    timestamps: true
  }
);

careerSchema.virtual("id").get(function getId() {
  return this.jobId;
});

careerSchema.set("toJSON", { virtuals: true });
careerSchema.set("toObject", { virtuals: true });

export default mongoose.model("Career", careerSchema);
