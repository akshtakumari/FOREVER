import multer from "multer";

const storage = multer.diskStorage({
  filename: (req, file, callback) => {
    callback(null, file.originalname);
  }
});

const upload = multer({ 
  storage,
  limits: {fileSize: 5 * 1024 * 1024} // Limit file size to 5MB 
});

export default upload;