const checkEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

const checkPass = (pass) => {
    // Min 6 chars
    return pass && pass.length >= 6
}

module.exports = { checkEmail, checkPass }
