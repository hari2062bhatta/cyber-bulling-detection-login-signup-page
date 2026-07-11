import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import user from "../models/register.models.js";
import dotenv from "dotenv";
dotenv.config();
class authControllers {
  async userRegister(req, res) {
    try {
      const response = await user.create(req.body);
      res.status(201).json({
        success: true,
        message: "user register successfully",
        data: response,
      });
    } catch (err) {
      res.status(403).json({
        success: false,
        message: "some error aries",
        error: err.message,
      });
    }
  }
  async userLogin(req, res) {
    try {
      const response = await user.findOne({ email: req.body.email });
      if (!response) {
        res.status(401).json({
          success: false,
          message: "invalid email",
        });
      } else {
        const isMatch = bcrypt.compareSync(
          req.body.password,
          response.password,
        );
        if (isMatch) {
          const token = jwt.sign(
            { email: response.email },
            process.env.JWT_SECRET,
            { expiresIn: "10m" },
          );
          res.status(200).json({
            success: true,
            message: "login successfull",
            data: {
              email: response.email,
              token,
            },
          });
        } else {
          res.status(401).json({
            success: false,
            message: "invalid password",
          });
        }
      }
    } catch (err) {}
  }
  verifyUser(req, res) {
    res.status(200).json({
      success: true,
      message: "Token is valid",
    });
  }
}

export default authControllers;
