const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
  console.log("Inside jwt middleware")

  if (!req.headers.authorization) {
    return res.status(401).json("Authorization failed....token missing")
  }

  const token = req.headers.authorization.split(" ")[1]

  try {
    const jwtResponse = jwt.verify(token, process.env.jwt_password)
    req.payload = jwtResponse.UserEmail
    next()
  } catch (err) {
    res.status(401).json("authorization failed, invalid token")
  }
}

module.exports = jwtMiddleware
