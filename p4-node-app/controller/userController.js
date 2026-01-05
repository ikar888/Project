import bcrypt from 'bcrypt';
import User from '../models/userSchema.js'
import {generateTokenAndSetCookie} from '../utils/generateToken.js'

const createUser = async (req, res, next) => {
  try {
    const {username, email, password} = req.body;
    const existingUser = await User.findOne({
      $or: [{
        username: username
      }, {
        email: email
      }]
    });

    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({
          message: 'Username already exist!'
        })
      }
      if (existingUser.email === email) {
        return res.status(400).json({
          message: 'Email already exist!'
        })
      }
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      email
    })

    const newUser = await user.save();

    const resObj = ({
      username: newUser.username,
      email: newUser.email,
      status: 'Success!',
      message: 'User created successfully!'
    });
    res.status(201).json(resObj);

  } catch (error) {
    next(error);
  }
};

const userLogin = async (req, res, next) => {
  try {
    const {username, password} = req.body;
    const user = await User.findOne({username});
    if(!user) {
      res.status(401).json({
        message: "User not found!"
      })
    }

    const passwordValid = await bcrypt.compare(password, user.password)
        if(!passwordValid) {
      res.status(401).json({
        message: "Invalid password!"
      })
    }

    const userObj = {id: user._id};
    generateTokenAndSetCookie(userObj, res);
    
    const resObj = {
      status: 'Success!',
      message: 'Login successful!',
      user: user.username
    };

    res.status(200).json(resObj);

  } catch (error) {
    next(error);
  }
};

const userLogout = async (req, res, next) => {
  try{

    res.cookie("jwt", "", { maxAge: 0 });
    const resObj = ({
      status: 'Success!',
      message: 'Logout successful!'
    });

    res.status(200).json(resObj);

  } catch (error) {
    next(error);
  }
};

const profile = async (req, res, next) => {
  try {
    const user = await User.findById(req.payload.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    const resObj = { data: { user } };
    res.status(200).json(resObj);
  } catch (error) {
    next(error);
  }
};

export {
  createUser,
  userLogin,
  userLogout,
  profile
};