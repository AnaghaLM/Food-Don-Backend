const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  quantity: {
    type: String,
    required: true
  },
 preparedAt: {
  type: Date,
  required: true
},
expiredAt: {
  type: Date,
  required: true
},


  image: {
    type: String,
    required: true
  },
  userMail: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default:'Available'
      // Available | Picked | Delivered | Accepted 
  },
   location: {
    type: String,
    required: true
  },
  assignedVolunteer:{
    type:String,
    default:null
  },
  pickupTime: {
  type: Date,
  default: null
},

dropOffLocation: {
  type: String,
  default: ""
}



})

module.exports = mongoose.model("foods", foodSchema)
