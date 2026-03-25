import * as authService from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const result = await authService.loginAdmin(req.body);

    if (!result) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
