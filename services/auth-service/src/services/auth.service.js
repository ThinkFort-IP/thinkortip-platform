import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Admin from "../models/admin.model.js";

const getJwtSecret = () =>
  process.env.AUTH_JWT_SECRET || process.env.NEXTAUTH_SECRET;

export const loginAdmin = async ({ email, password }) => {
  if (!email || !password) {
    return null;
  }

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).lean();

  if (!admin) {
    return null;
  }

  const isValid = await bcrypt.compare(password, admin.password);

  if (!isValid) {
    return null;
  }

  const jwtSecret = getJwtSecret();

  if (!jwtSecret) {
    throw new Error("AUTH_JWT_SECRET is missing");
  }

  const payload = {
    sub: admin._id.toString(),
    email: admin.email,
    role: admin.role
  };

  const token = jwt.sign(payload, jwtSecret, { expiresIn: "7d" });

  return {
    token,
    user: {
      id: admin._id.toString(),
      email: admin.email,
      role: admin.role
    }
  };
};
