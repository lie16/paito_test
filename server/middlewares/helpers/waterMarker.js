const Jimp = require('jimp');

// This module exports an asynchronous middleware function that applies a watermark to uploaded images.
module.exports = async (req,res,next) => {
    // If no files are uploaded, proceed to the next middleware
    if (!req.files.length) {
        return next()
    }
    // Watermark options
    const options = {
        ratio: 0.6, // Ratio of watermark size to image size
        opacity: 0.4, // Opacity of the watermark
        text: 'K I N D E E M', // Text watermark (not used in current implementation)
        textSize: Jimp.FONT_SANS_64_BLACK, // Text size (not used in current implementation)
    }
    // Helper function to calculate new dimensions for the watermark
    const getDimensions = (H, W, h, w, ratio) => {
        let hh, ww;
        if ((H / W) < (h / w)) {    // If image has greater height
            hh = ratio * H;
            ww = hh / h * w;
        } else {                // If image has greater width
            ww = ratio * W;
            hh = ww / w * h;
        }
        return [hh, ww];
    }
    // Process each uploaded file
    let results = req.files.map(async file=>{
        // Read the watermark image
        const watermark = await Jimp.read('./public/uploads/logo.png');
        const imagePath = file.path

        // Read the main image
        const main = await Jimp.read(imagePath);
        // Calculate new dimensions for the watermark
        const [newHeight, newWidth] = getDimensions(main.getHeight(), main.getWidth(), watermark.getHeight(), watermark.getWidth(), options.ratio);
        // Resize the watermark
        watermark.resize(newWidth, newHeight);
        // Calculate watermark position
        const positionX = ((main.getWidth() - newWidth) / 2)+250;    
        const positionY = ((main.getHeight() - newHeight) / 2+200);  
        // Set watermark opacity
        watermark.opacity(options.opacity);
        // Composite the watermark onto the main image
        main.composite(watermark,
            positionX,
            positionY,
            Jimp.HORIZONTAL_ALIGN_CENTER | Jimp.VERTICAL_ALIGN_MIDDLE);
        // Write the watermarked image back to the file system
        return main.quality(100).write(imagePath);
    })
    // Wait for all images to be watermarked
    await Promise.all(results)
    // Proceed to the next middleware
    next()
}