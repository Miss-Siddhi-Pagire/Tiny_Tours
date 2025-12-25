import User from "../model/user.js";

export const userSignup = async (req, res) => {
    const { name, email, mobile, city, country, password } = req.body;
    const newUser = new User({
        name,
        email,
        mobile,
        city,
        country,
        password
    });
    if (!name || !email || !password) {
        return res.json({
            success: false,
            message: "Name,Email,Password required",
            data: null,
        });
    }
    try {
        const savedUser=await newUser.save();
        res.status(200).json({
            success:true, 
            data:savedUser,
            message: "User registered successfully" 
        });
    } catch (error) {
        res.status(500).json({ 
            success:true, 
            data:null,
            message: error.message
         });
    }
};

export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      success: false,
      message: "Email and Password required",
      data: null,
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
        data: null,
      });
    }

    if (user.password !== password) {
      return res.json({
        success: false,
        message: "Invalid password",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: user,
      message: "Login successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: error.message,
    });
  }
};

