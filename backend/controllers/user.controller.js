const UserModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const validators = require('../utils/validators')
const helpers = require('../utils/helpers')

const register = async (req, res) => {
    try {
        const { name, email, pass, cPass } = req.body
        if (!name || !email || !pass || !cPass) {
            return res.status(400).json({ error: 'All fields are required' })
        }
        if (pass !== cPass) {
            return res.status(400).json({ error: 'Passwords do not match' })
        }
        if (!validators.checkEmail(email)) {
            return res.status(400).json({ error: 'Invalid email address' })
        }
        if (!validators.checkPass(pass)) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' })
        }
        const userExists = await UserModel.findOne({ email: email.toLowerCase() })
        if (userExists) {
            return res.status(409).json({ error: 'User already exists with this email' })
        }
        const hashedPass = await bcrypt.hash(pass, 12)
        const newUser = new UserModel({ name: name.trim(), email: email.toLowerCase(), password: hashedPass })
        await newUser.save()
        const token = helpers.createJWT(newUser._id, newUser.email)
        res.status(201).json({
            message: 'Account created successfully',
            token,
            user: { name: newUser.name, email: newUser.email }
        })
    } catch (e) {
        console.error('Register error:', e)
        res.status(500).json({ error: 'Server error during registration' })
    }
}

const login = async (req, res) => {
    try {
        const { email, pass } = req.body
        if (!email || !pass) {
            return res.status(400).json({ error: 'Email and password are required' })
        }
        const user = await UserModel.findOne({ email: email.toLowerCase() })
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' })
        }
        const isMatch = await bcrypt.compare(pass, user.password)
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' })
        }
        const token = helpers.createJWT(user._id, user.email)
        res.status(200).json({
            message: 'Login successful',
            token,
            user: { name: user.name, email: user.email }
        })
    } catch (e) {
        console.error('Login error:', e)
        res.status(500).json({ error: 'Server error during login' })
    }
}

const getProfile = async (req, res) => {
    try {
        const user = await UserModel.findById(req.user.userId).select('-password')
        if (!user) return res.status(404).json({ error: 'User not found' })
        res.status(200).json({ user })
    } catch (e) {
        res.status(500).json({ error: 'Server error' })
    }
}

const deleteUser = async (req, res) => {
    try {
        const { pass } = req.body
        if (!pass) return res.status(400).json({ error: 'Password is required' })
        const user = await UserModel.findById(req.user.userId)
        if (!user) return res.status(404).json({ error: 'User not found' })
        const isMatch = await bcrypt.compare(pass, user.password)
        if (!isMatch) return res.status(401).json({ error: 'Invalid password' })
        await UserModel.deleteOne({ _id: req.user.userId })
        res.status(200).json({ message: 'Account deleted successfully' })
    } catch (e) {
        console.error('Delete user error:', e)
        res.status(500).json({ error: 'Server error' })
    }
}

module.exports = { register, login, getProfile, deleteUser }
