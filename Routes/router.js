const express = require('express')
const userController = require('../Controllers/userController')
const donationController=require('../Controllers/donationController')
const multerConfig=require('../Middleware/imageMulter')
const jwtMiddleware=require('../Middleware/jwtMiddleware')

const router = new express.Router()

// REGISTER API
router.post('/register', userController.registerController)

router.post('/login', userController.loginController)


router.post('/google-login',userController.googleLoginController)


router.post(  '/add-donation',jwtMiddleware,multerConfig.single('image'),donationController.addDonationController) 


router.get('/get-all-donations',jwtMiddleware,donationController.getAllDonationController)

router.get('/get-singledonation/:id',jwtMiddleware,donationController.getSingleDonationController)

router.get('/get-dashBoard-food',jwtMiddleware,donationController.getfoodDashBoardController)


router.put('/update-donation/:id',jwtMiddleware,multerConfig.single('image'),donationController.updateDonationController)


router.delete('/delete-donation/:id',jwtMiddleware,donationController.deleteDonationController)


router.put('/update-donor',jwtMiddleware,multerConfig.single('profile'),userController.updateDonorController)

//volunteer
router.get('/get-recent',jwtMiddleware,donationController.getRecentFoodsController)

router.put('/update-volunteer',jwtMiddleware,multerConfig.single('profile'),userController.updateVolunteerController)

router.get('/get-available',jwtMiddleware,donationController.getAvailableFoodsController);

router.put( "/accept-donation/:id",jwtMiddleware, donationController.acceptDonationController);


router.get( "/my-tasks",jwtMiddleware,donationController.getMyTasksController);

router.put( "/mark-picked/:id", jwtMiddleware,donationController.markAsPickedController);


router.get( "/donation/:id",jwtMiddleware, donationController.getSinglePickupDonationController);
 
  
 



router.put("/mark-delivered/:id",  jwtMiddleware, donationController.markAsDeliveredController);


 router.put('/update-admin',jwtMiddleware,multerConfig.single('profile'),userController.updateAdminController)
 


router.get(
  "/admin-volunteers",
  jwtMiddleware,
  userController.getAllVolunteersController
);

router.put(
  "/update-volunteer-status/:id",
  jwtMiddleware,
  userController.updateVolunteerStatus
);

router.delete(
  "/admin-delete-volunteers/:id",
  jwtMiddleware,
  userController.deleteVolunteer
);



router.get('/get-all-admin-donation',jwtMiddleware,donationController.getAllAdminDonationController)


 
 router.get( "/admin-donation/:id",jwtMiddleware,donationController.getAdminDonationDetails);
   
router.get("/getadminSingleDonor",jwtMiddleware,userController.getadminSingleDonor);
  


 




 router.put(
  "/admin/set-dropoff/:id",
  jwtMiddleware,
 donationController.setDropOffLocationController
);


 

 
  
 

 



module.exports = router
