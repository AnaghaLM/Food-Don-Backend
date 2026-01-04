const foods = require('../Models/foodModel')

exports.addDonationController = async (req, res) => {
  console.log("inside addDonationController");

  const { title, description, quantity, preparedAt, expiredAt, location } = req.body;
  const userMail = req.payload;

  try {
    if (!req.file) {
      return res.status(400).json("Image upload failed");
    }

    // convert to Date
    const preparedDate = new Date(preparedAt);
    const expiredDate = new Date(expiredAt);

    // validation
    if (expiredDate <= preparedDate) {
      return res
        .status(400)
        .json("Expiry time must be after prepared time");
    }

    const image = req.file.filename;

    const newDonation = new foods({
      title,
      description,
      quantity,
      preparedAt: preparedDate,
      expiredAt: expiredDate,
      image,
      userMail,
      location,
      status: "Available",
      assignedVolunteer: null,
    });

    await newDonation.save();
    res.status(200).json(newDonation);

  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};





exports.getAllDonationController=async(req,res)=>{
    console.log("inside getAllDonationController")
 const userMail =req.payload
    try{
        
        const allDonations = await foods.find({userMail })
        console.log(allDonations)
        res.status(200).json(allDonations)

    }
    catch(err){
        res.status(500).json(err)
    }
}


exports.getSingleDonationController=async(req,res)=>{
  console.log("inside getSingleDonationController")

    const {id} = req.params

    try{
        const result = await foods.findOne({_id:id})
        res.status(200).json(result)
    }
    catch(err){
        res.status(500).json(err)
    }
}




exports.getfoodDashBoardController=async(req,res)=>{
    console.log("inside getfoodDashBoardController")
 const userMail =req.payload

    try{
       
        const dashBoardFood = await foods.find({userMail }).sort({_id:-1}).limit(4)
        res.status(200).json(dashBoardFood)
        
    }
    catch(err){
        res.status(500).json(err)
       
    }

}



exports.updateDonationController=async(req,res)=>{
    console.log("inside updateDonationController")

    const {title,description,location,quantity, preparedAt,validHours,status}=req.body
    const {id} = req.params
    const image = req.file ? req.file.filename : req.body.image;
    try{
     
        const updatedDonation =await foods.findByIdAndUpdate({_id:id},{title,description,location,quantity, preparedAt,validHours,status,image},{new:true})
        res.status(200).json(updatedDonation)
    }
    catch(err){
        res.status(500).json(err)
    }
}



exports.deleteDonationController=async(req,res)=>{
    console.log("inside deleteDonationController")

    const {id} = req.params

    try{
        await foods.findByIdAndDelete({_id:id})
        res.status(200).json("Donation deleted successfully")
    }
    catch(err){
        res.status(500).json(err)
    }
}



exports.getRecentFoodsController = async (req, res) => {
  try {
    const recentFoods = await foods
      .find()             
      .sort({ _id: -1 })   
      .limit(4);          

    res.status(200).json(recentFoods);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getAvailableFoodsController = async (req, res) => {
  console.log("inside getAvailableFoodsController");

  const search = req.query.search || "";
  const now = new Date();

  try {
    const result = await foods.find({
      status: "Available",
      expiredAt: { $gt: now },
      location: { $regex: search, $options: "i" }
    });

    console.log(result);
    res.status(200).json(result);

  } catch (error) {
    res.status(500).json(error);
  }
};








exports.acceptDonationController = async (req, res) => {
  const { id } = req.params;
  console.log(id)
  const volunteerId = req.payload;  //email of volunteer

  try {
    const food = await foods.findOne({
      _id: id,
      status: "Available",
      expiredAt: { $gt: new Date() }
    });

   if (!food) {
  return res.status(400).json("Donation not available");
}

if (!food.dropOffLocation) {
  return res.status(400).json("Drop-off location not assigned");
}

    food.status = "Accepted";
    food.assignedVolunteer = volunteerId;

    await food.save();
    res.status(200).json(food);

  } catch (error) {
    res.status(500).json(error);
  }
};






exports.getMyTasksController = async (req, res) => {
  const volunteerId = req.payload;


  try {
    const tasks = await foods.find({
      assignedVolunteer: volunteerId,
      status: { $in: ["Accepted", "Picked", "Delivered"] }
    });

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json(error);
  }
};


exports.markAsPickedController = async (req, res) => {
  const { id } = req.params;
  const volunteerId = req.payload;

  try {
    const task = await foods.findOne({
      _id: id,
      assignedVolunteer: volunteerId,
      status: "Accepted",
      
    });

    if (!task) {
      return res.status(400).json("Invalid task or action");
    }

    task.status = "Picked";
    task.pickupTime=new Date();
    await task.save();

    res.status(200).json(task);

  } catch (error) {
    res.status(500).json(error);
  }
};






exports.getSinglePickupDonationController = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await foods.findById(id);

    if (!donation) {
      return res.status(404).json("Donation not found");
    }

    res.status(200).json(donation);
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};



exports.markAsDeliveredController = async (req, res) => {
  const { id } = req.params;
  const volunteerId = req.payload;

  try {
    const task = await foods.findOne({
      _id: id,
      assignedVolunteer: volunteerId,
      status: "Picked"
    });

    if (!task) {
      return res.status(400).json("Invalid task or action");
    }

    task.status = "Delivered";
    await task.save();

    res.status(200).json(task);

  } catch (error) {
    res.status(500).json(error);
  }
};






exports.getAllAdminDonationController = async (req, res) => {
    console.log("inside getAllAdminDonationController")

    try {

        const result = await foods.find()
        console.log(result);

        res.status(200).json(result)

    } catch (error) {
        res.status(500).json(error)

    }
}





exports.getAdminDonationDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const admindonation = await foods.findOne({ _id: id });

    if (!admindonation) {
      return res.status(404).json("Donation not found");
    }

    res.status(200).json(admindonation);
  } catch (error) {
    res.status(500).json(error);
  }
};





 exports.setDropOffLocationController = async (req, res) => {
  const { id } = req.params;
  const { dropOffLocation } = req.body;

  try {
    const donation = await foods.findOne({
      _id: id,
      status: "Available"
    });

    if (!donation) {
      return res.status(400).json("Donation not available");
    }

    donation.dropOffLocation = dropOffLocation;

    await donation.save();
    res.status(200).json(donation);

  } catch (error) {
    res.status(500).json(error);
  }
};
