//step: 1//6
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
cloudinary.config(
    {
        cloud_name:process.env.CLOUD_NAME,
        api_key :process.env.CLOUD_API_KEY,
        api_secret :process.env.CLOUD_API_SECRET
    }
)

// now config the storage
// code form https://www.npmjs.com/package/multer-storage-cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'yanzoo-dev-uploads',
    allowedformat: ['png' , 'jpg' ,'jpeg'] // supports promises as well
    
  },
});

// exports

module.exports= 
{
    cloudinary,
    storage
}
// and this will be used in the routes/lisitng.js
//step: 2/6