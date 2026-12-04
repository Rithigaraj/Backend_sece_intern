let Users= require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail=require('../utils/gmail')

let signup = async (req,res)=>{
  try {
    const { username, password, email, role } = req.body
    if (!username || !password || !email || !role) {
      return res.status(400).json({ msg: "missing fields" })
    }
    if (password.length < 8) {
      return res.status(400).json({ msg: "password must be at least 8 characters" })
    }

    const userfound = await Users.findOne({ $or: [{ username }, { email }] })
    if (userfound) {
      return res.status(409).json({ msg: "user already exists" })
    }

    const hashedpassword = await bcrypt.hash(password, 10)
    await Users.create({ username, password: hashedpassword, email, role })

    try {
      await sendemail(email, username)
    } catch (emailError) {
      console.error("Registration email failed:", emailError.message)
    }

    return res.status(201).json({ msg: "Registration successful" })
  } catch (error) {
    return res.status(500).json({ msg: error.message })
  }
}

let signin = async (req,res)=>{
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ msg: "missing fields" })
    }

    const userfound = await Users.findOne({ email })
    if (!userfound) {
      return res.status(401).json({ msg: "email or password is wrong" })
    }

    const ispassword = await bcrypt.compare(password, userfound.password)
    if (!ispassword) {
      return res.status(401).json({ msg: "email or password is wrong" })
    }
    if (!process.env.JWTSECRET) {
      return res.status(500).json({ msg: "JWT secret is not configured" })
    }

    const token = jwt.sign(
      { useremail: email, role: userfound.role, aud: 'sece backend' },
      process.env.JWTSECRET,
      { expiresIn: '10d' }
    )
    return res.status(200).json({ msg: "login successful", token })
  } catch (error) {
    return res.status(500).json({ msg: error.message })
  }
}

module.exports={signup,signin}
