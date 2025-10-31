const express = require("express")
const cors = require("cors")
const app = express();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");


app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
mongoose.connect(
  "mongodb+srv://dpdp8311:dpdp8311@cluster0.5ysqydm.mongodb.net/TableDetails"
).then(() => {
    console.log("connected to database")
}).catch((e) => {
    console.log(e)
})

const userSchema= new mongoose.Schema({
    name:String,
    email:String,
    phone:Number
})
const User = new mongoose.model("User", userSchema)


const detailsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  phone: { type: Number, required: true }
});
const Credential = new mongoose.model("Credential", detailsSchema);


app.post('/signup', async (req, res) => {
    try {
        const { name, email, password,phone } = req.body
    
     
        if (!name || !email || !password || !phone) {
          return res.status(400).json({ message: 'All fields are required' })
        }
    
        if (password.length < 6) {
          return res.status(400).json({ message: 'Password must be at least 6 characters' })
        }
    
       
        const existingUser = await Credential.findOne({ email });
        if (existingUser) {
          return res.status(400).json({ message: 'User already exists' })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
    
        const user = new Credential({ name, email, password: hashedPassword, phone });
        await user.save()
        
        let token = jwt.sign({ email }, "dpdpdpdpdp");
        res.cookie("token", token);
    
        res.status(201).json({ message: 'User created successfully', userId: user._id })
      } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
      }
})



app.post('/login', async (req, res) => {
     try {
        const { email, password } = req.body
    
         const user = await Credential.findOne({ email });
         
        if (!user) {
          return res.status(401).json({ message: 'Invalid email or password' })
        }
    
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
          return res.status(401).json({ message: 'Invalid email or password' })
         }
          let token = jwt.sign({ email: user.email }, "dpdpdpdpdp");
          res.cookie("token", token);
    
        res.json({ message: 'Login successful', userId: user._id })
      } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
      }
})

app.get("/users", async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ error: "User not found" })
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})
app.post("/addusers", async (req, res) => {
    try {
        const {name, email, phone} = req.body
        const user = new User({name, email, phone})
        await user.save()
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})
app.put("/updateusers/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!user) {
            return res.status(404).json({ error: "User not found" })
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.delete("/deleteuser/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) {
            return res.status(404).json({ error: "User not found" })
        }
        res.status(200).json({ message: "User deleted successfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})




app.get('/', (req, res) => {
    res.send("hello ")
})
app.listen(5000, () => {
    console.log("server is running on port 5000")
})