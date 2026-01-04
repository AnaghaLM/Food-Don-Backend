const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    default: "Donor"   
  },

  profile: {
    type: String,
    default: ""
  },
  phone:{
    type:String,
    default:""
  },
  userstatus: {
  type: String,
  // ["Pending", "Approved", "Rejected"]
  default: "Pending"
}

})

// create model
const users = mongoose.model("users", userSchema)

module.exports = users
