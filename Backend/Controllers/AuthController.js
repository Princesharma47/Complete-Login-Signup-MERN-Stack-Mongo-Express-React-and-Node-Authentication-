const bcrypt = require("bcrypt"); 
const jwt = require("jsonwebtoken");      
const UserModel = require("../Models/User");    

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if(user){
            return res.status(400).json({ message: "User already exists, you can login ", success:false  });
        }   
        const newModel = new UserModel({ name, email, password });
        newModel.password = await bcrypt.hash(password, 10);   
        await newModel.save();
        res.status(201).json({ message: " signup User created successfully", success:true });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", success:false });
    }
};      
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if(!user){
            return res.status(400).json({ message: "User not found, you can signup ", success:false  });
        }   
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({ message: "Invalid password", success:false });
        }
        const jwttoken = jwt.sign({email: user.email, id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });  
        res.status(200).json({ message: "Login success", success:true, jwttoken, email, name:user.name, id:user._id });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", success:false });
    }
};

module.exports = { signup, login };