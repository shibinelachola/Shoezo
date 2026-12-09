const User = require('../Model/usermodel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//Registercontroller logic//

exports.registercontroller = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'please provide all required fields' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    return res.status(201).json({
      message: 'User registered successfully',
      user: { _id: newUser._id, name, email: newUser.email },
    });
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};

//logincontroller logic//

exports.logincontroller = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: 'Invalid Email',
      });
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({
        message: 'Invalid Password',
      });
    }

    //jwt token
    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_PASS,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      message: 'Login sucessfully',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
