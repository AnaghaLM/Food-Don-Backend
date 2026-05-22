const users = require('../Models/userModel')
const jwt = require('jsonwebtoken')


exports.registerController = async (req, res) => {
  console.log("inside registerController")

  const { username, email, password ,role} = req.body
 

  try {
   
    const existingUser = await users.findOne({ email })

    if (existingUser) {
      return res.status(409).json("User already exists")
    }

   
    const newUser = new users({
      username,
      email,
      password,
      role
    })
    //   console.log(newUser)

    await newUser.save()

    res.status(200).json(newUser)

   

  } catch (err) {
    res.status(500).json(err)
  }
}






exports.loginController=async(req,res)=>{
  console.log("Inside loginController")

  const {email,password}=req.body

   try{

    const existingUser = await users.findOne({email})

    if(existingUser){
    
      if(existingUser.password==password){

        //to generate token 
           
        const token = jwt.sign({ UserEmail: existingUser.email },process.env.jwt_password)


 

        res.status(200).json({users:existingUser,token})
      }
      else{
        res.status(404).json("Invalid password or email")
      }

    }
    else{
      res.status(404).json("Account does not exist")
    }

   }
   catch(err){
    console.log(err)
    res.status(500).json(err)
   }
}




exports.googleLoginController = async (req, res) => {
  console.log("inside googleLoginController");

  const { username, email, password, profile } = req.body



  try {
    const existingUser = await users.findOne({ email })
    console.log(existingUser);


    if (existingUser) {

     const token = jwt.sign(
  { UserEmail: existingUser.email },
  process.env.jwt_password
)
      res.status(200).json({ users: existingUser, token })
    }
    else {
      const newUser = new users({username, email, password, profile })
      await newUser.save()
      console.log(newUser);
      
      const token = jwt.sign(
  { UserEmail: newUser.email },
  process.env.jwt_password
)





      res.status(200).json({ user: newUser, token })
    }

  }
  catch (err) {
    console.log(err);

  }

}



exports.getDonorProfile=async(req,res)=>{
  console.log("inside getUserProfile")

  const email = req.payload

  try{
    const profile = await users.find({email})
    res.status(200).json(profile)
  }
  catch(err){
    res.status(500).json(err)
  }
}


exports.updateDonorController=async(req,res)=>{
  console.log("inside updateDonorController");

  const {username,password,phone,profile}=req.body
  const prof = req.file?req.file.filename:profile
  const email = req.payload

  try{
    const updateDonor= await users.findOneAndUpdate({email},{username,password,phone,profile:prof},{new:true})
    res.status(200).json(updateDonor)
    console.log(updateDonor)
  }
  catch(err){
    res.status(500).json(err)
  }
  
}







exports.getVolunteerProfile = async (req, res) => {
  console.log("inside getVolunteerProfile");

  const email = req.payload;

  try {
    const profile = await users.find({ email });
    res.status(200).json(profile);
  } catch (err) {
    res.status(500).json(err);
  }
};



exports.updateVolunteerController = async (req, res) => {
  console.log("inside updateVolunteerController");

  const { username, password, phone, profile } = req.body;


  const prof = req.file ? req.file.filename : profile;

  const email = req.payload;

  try {
    const updatedVolunteer = await users.findOneAndUpdate(
      { email },
      { username, password, phone, profile: prof },
      { new: true }
    );

    res.status(200).json(updatedVolunteer);
    console.log(updatedVolunteer);
  } catch (err) {
    res.status(500).json(err);
  }
};












exports.updateAdminController = async (req, res) => {
  console.log("inside updateAdminController");

  const { username, password, phone, profile } = req.body;


  const prof = req.file ? req.file.filename : profile;

  const email = req.payload;

  try {
    const updatedAdmin = await users.findOneAndUpdate(
      { email },
      { username, password, phone, profile: prof },
      { new: true }
    );

    res.status(200).json(updatedAdmin);
    console.log(updatedAdmin);
  } catch (err) {
    res.status(500).json(err);
  }
};


exports.getAllVolunteersController = async (req, res) => {
  try {
    const volunteers = await users.find({ role: "Volunteer" });
    res.status(200).json(volunteers);
  } catch (err) {
    res.status(500).json(err);
  }
};



exports.updateVolunteerStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const updatedUser = await users.findByIdAndUpdate(
      req.params.id,
      { userstatus: status },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json(err);
  }
};



exports.deleteVolunteer = async (req, res) => {
  try {
    await users.findByIdAndDelete(req.params.id);
    res.status(200).json("Volunteer deleted");
  } catch (err) {
    res.status(500).json(err);
  }
};






exports.getadminSingleDonor= async (req, res) => {
  console.log("getadminSingleDonor")

  const {email} = req.query
  console.log(email);
  

  try {
    const result = await users.findOne({email})
    
    res.status(200).json(result)

  } catch (error) {
    res.status(500).json(error)
  }
}















