const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register

exports.register = async (req,res)=>{

try{

const {name,email,phone,password}=req.body;

if(!name || !email || !phone || !password){

return res.status(400).json({
message:"Please fill all fields"
});

}

const userExist=await User.findOne({email});

if(userExist){

return res.status(400).json({
message:"Email already registered"
});

}

const salt=await bcrypt.genSalt(10);

const hashedPassword=await bcrypt.hash(password,salt);

const newUser=new User({

name,
email,
phone,
password:hashedPassword

});

await newUser.save();

res.status(201).json({

message:"Registration Successful"

});

}

catch(error){

res.status(500).json({

message:error.message

});

}

};




exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
},
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};