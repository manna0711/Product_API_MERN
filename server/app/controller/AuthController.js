const jwt = require('jsonwebtoken')
const path = require('path')
const usermodel = require("../model/usermodel");
const sendEmailVerificationOTP = require('../helper/sendOtpVerify')
const { comparePassword, hashedPassword } = require("../middleware/Auth");
const OtpModel = require('../model/otpModel')

class AuthController {


  async register(req, res) {
    try {
      console.log(req.body);

      const { name, email, password } = req.body;

      const existingUser = await usermodel.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          status: false,
          message: "Email is already registered",
        });
      }

      const hashed = hashedPassword(password);

      const user = new usermodel({
        name,
        email,
        password: hashed,
      });

      const data = await user.save();
      sendEmailVerificationOTP(req, user)

      return res.status(201).json({
        status: true,
        message: "User created successfully and otp send to your mail id",
        data: data,
      });
    } catch (error) {
      console.error(error);

      if (
        error.code === 11000 &&
        error.keyPattern &&
        error.keyPattern.email
      ) {
        return res.status(500).json({
          status: false,
          message: "Email is already available",
        });
      }

      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { email, otp } = req.body;
      // Check if all required fields are provided
      if (!email || !otp) {
        return res.status(400).json({ status: false, message: "All fields are required" });
      }
      const Userexisting = await usermodel.findOne({ email });

      // Check if email doesn't exists
      if (!Userexisting) {
        return res.status(404).json({ status: "failed", message: "Email doesn't exists" });
      }

      // Check if email is already verified
      if (Userexisting.is_verify) {
        return res.status(400).json({ status: false, message: "Email is already verified" });
      }
      // Check if there is a matching email verification OTP
      const emailVerification = await OtpModel.findOne({ userId: Userexisting._id, otp });
      if (!emailVerification) {
        // if (!Userexisting.is_verify) {
        //   console.log(existingUser);
        //   await sendEmailVerificationOTP(req, Userexisting);
        //   return res.status(400).json({ status: false, message: "Invalid OTP, new OTP sent to your email" });
        // }
        return res.status(400).json({ status: false, message: "Invalid OTP" });
      }
      // Check if OTP is expired
      const currentTime = new Date();
      // 15 * 60 * 1000 calculates the expiration period in milliseconds(15 minutes).
      const expirationTime = new Date(emailVerification.createdAt.getTime() + 3 * 60 * 1000);
      if (currentTime > expirationTime) {
        // OTP expired, send new OTP
        // await sendEmailVerificationOTP(req, existingUser);
        // return res.status(400).json({ status: "failed", message: "OTP expired, new OTP sent to your email" });
        return res.status(400).json({ status: false, message: "OTP expired" });
      }
      // OTP is valid and not expired, mark email as verified
      Userexisting.is_verify = true;
      await Userexisting.save();

      // Delete email verification document
      await OtpModel.deleteMany({ userId: Userexisting._id });
      return res.status(200).json({ status: true, message: "Email verified successfully" });


    } catch (error) {
      console.error(error);
      res.status(500).json({ status: false, message: "Unable to verify email, please try again later" });
    }

  }

  async resendOTP(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ status: false, message: "Email is required" });
      }

      const user = await usermodel.findOne({ email });
      if (!user) {
        return res.status(404).json({ status: false, message: "User not found" });
      }

      if (user.is_verify) {
        return res.status(400).json({ status: false, message: "Email is already verified" });
      }

      await sendEmailVerificationOTP(req, user);
      return res.status(200).json({ status: true, message: "OTP resent to email" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ status: false, message: "Failed to resend OTP" });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body
      if (!email || !password) {
        return res.status(400).json({
          status: false,
          message: 'all field required'
        })
      }
      const user = await usermodel.findOne({ email })
      if (!user) {
        return res.status(400).json({
          status: false,
          message: 'user not found'
        })
      }
      const ismatch = comparePassword(password, user.password)
      if (!ismatch) {
        return res.status(400).json({
          status: false,
          message: 'invalid password'
        })
      }
      const token = jwt.sign({
        _id: user._id,
        name: user.name,
        email: user.email,
      }, process.env.JWT_SECRECT_KEY, { expiresIn: "2h" })
      return res.status(200).json({
        status: true,
        message: 'login successfully',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
        },
        token: token
      })
    } catch (error) {
      console.log(error);

    }
  }
}


module.exports = new AuthController()