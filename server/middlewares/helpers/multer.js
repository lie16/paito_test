const path = require("path");
const multer = require("multer");


// User's storage configuration for Multer
const storageByUser = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/uploads') // Destination folder for uploaded files
  },
  filename: function (req, file, cb) {
    // Define filename format: fieldname-userId-timestamp.extension
    cb(null, file.fieldname + '-' + req.user._id + '-' + Date.now() + path.extname(file.originalname))
  }
})

// Admin's storage configuration for Multer
const storage =  multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/uploads') // Destination folder for uploaded files
    },
    filename: function (req, file, cb) {
      // Define filename format: fieldname-profileId-timestamp.extension
      cb(null, file.fieldname + '-' + req.profile._id + '-' + Date.now() + path.extname(file.originalname))
    }
  })

// Superadmin's storage configuration for Multer
const storageBySuperAdmin = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/uploads') // Destination folder for uploaded files
  },
  filename: function (req, file, cb) {
    // Define filename format: fieldname-adminRole-adminId-timestamp.extension
    cb(null, file.fieldname + '-' + req.admin.role +req.admin._id + '-' + Date.now() + path.extname(file.originalname))
  }
})

// File filter to allow only image files (png, jpg, jpeg)
const fileFilter = (req, file, callback) => {
  const ext = path.extname(file.originalname);
  if (ext !== '.png' && ext !== '.jpg' && ext !== '.JPG' && ext !== '.jpeg') {
    return callback(new Error('Not Image')) // Reject non-image files
  }
  callback(null, true) // Accept image files
}

// File size limits
const limits = { fileSize: 2480 * 3230 } // Approximately 8MB

// Exports for various upload configurations
// exports.uploadAdminDoc = multer({ storage, fileFilter, limits }).fields([
//   { name: "citizenshipFront", maxCount: 1 },
//   { name: "citizenshipBack", maxCount: 1 },
//   { name: "businessLicence", maxCount: 1 }
// ]);

// Upload single admin document
exports.uploadAdminDoc = multer({ storage,fileFilter,limits }).single("doc");
// Upload single admin photo
exports.uploadAdminPhoto = multer({ storage, fileFilter, limits }).single("photo");
// Upload single user photo
exports.uploadUserPhoto = multer({ storage: storageByUser, fileFilter, limits }).single("photo");

// Upload multiple product images (up to 5)
exports.uploadProductImages = multer({ storage, fileFilter, limits }).array("productImages",5)
// Upload single banner photo with a larger file size limit
exports.uploadBannerPhoto = multer({ storage:storageBySuperAdmin ,fileFilter, limits: { fileSize: 8480 * 4230 } }).single("bannerPhoto")