import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const tokenValidation = (req, res, next) => {
  try {
    const token = req.headers.token;
  console.log(token)
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not provided",
      });
    }

    const verify = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verify; // optional: store user data

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token expired or unauthorized user",
    });
  }
};

export default tokenValidation;