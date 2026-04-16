import express from 'express'
import cors from 'cors'
import connectDB from './db.js'
import User from './models/User.js'
import Note from './models/Note.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

// const testUser = async ()=>{
//   const user = await User.create({
//     email: "test@test.com",
//     password: "123456"
//   })
//   console.log(user)
// }
// testUser()

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World')
})

await connectDB()

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization
  if (!token) {
    return res.status(401).json({ message: "No token" })
  }
  try {
    const decoded = jwt.verify(token, "secretkey")
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" })
  }
}

app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" })
    }
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
      email,
      password: hashedPassword,
    })
    console.log("New User added: ", user)
    res.json({ message: "User registered successfully" })
  } catch (err) {
    res.status(500).json({ message: "Server Error" })
  }

})

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const existingUser = await User.findOne({ email })
    if (!existingUser) {
      return res.status(400).json({ message: "Invalid email" })
    }
    const checkPassword = await bcrypt.compare(password, existingUser.password)
    if (!checkPassword) {
      return res.status(400).json({ message: "Invalid Password" })
    }
    const token = jwt.sign(
      { id: existingUser._id },
      "secretkey",
      { expiresIn: "1h" }
    )
    res.json({ token })
  } catch (err) {
    res.status(500).json({ message: "Server Error" })
  }

})

app.get('/notes', authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id })
    res.json(notes)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

app.post('/notes', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body
    if (!text) {
      return res.status(400).json({ message: "Text is required" })
    }
    const newNote = await Note.create({
      text,
      user: req.user.id,
    })
    res.json(newNote)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

app.delete('/notes/:id', authMiddleware, async (req, res) => {
  try {
    const id = req.params.id
    const deletedNote = await Note.findOneAndDelete({
      _id: id,
      user: req.user.id,
    })
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found or unauthorized" })
    }
    res.json({ message: "Note Deleted" })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }

})

app.put('/notes/:id', authMiddleware, async (req,res) => {
  try{
    const id = req.params.id
    const {text} = req.body
    if(!text){
      return res.status(400).json({message:"Note cannot be empty"})
    }
    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id,
      },
      {text},
      {new: true}
    ) 
    if(!updatedNote){
      return res.status(404).json({message:"Note not found or unauthorized"})
    }
    res.json(updatedNote)
  } catch(err){
    return res.status(500).json({message:"Server error"})
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})