const jwt = require('jsonwebtoken')
require('dotenv').config()

const createJWT = (userId, email) => {
    return jwt.sign(
        { userId, email },
        process.env.SECRET,
        { expiresIn: '7d' }
    )
}

module.exports = { createJWT }
