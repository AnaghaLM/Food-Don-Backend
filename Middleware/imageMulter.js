const multer = require('multer')

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads')
  },
  filename: (req, file, cb) => {
    cb(null, `image-${Date.now()}-${file.originalname}`)
  }
})

const fileFilter = (req, file, cb) => {
  console.log("Uploaded mimetype:", file.mimetype) // 👈 DEBUG LINE

  if (
    file.mimetype === 'image/png' ||
    file.mimetype === 'image/jpg' ||
    file.mimetype === 'image/jpeg' ||
    file.mimetype === 'image/webp'   // ✅ IMPORTANT
  ) {
    cb(null, true)
  } else {
    cb(new Error('Accept only png, jpg, jpeg or webp files'), false)
  }
}

const multerConfig = multer({ storage, fileFilter })
module.exports = multerConfig
