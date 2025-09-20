// Import the file system module
const fs = require("fs");

// Export a function that takes an array of file paths and removes them after a delay
module.exports = files => {
    return Promise.all(
        files.map(
            file =>
                new Promise((res, rej) => {
                    try {
                        // Set a timeout to unlink the file after 10 seconds
                        setTimeout(() => {                            
                            fs.unlink(file, err => {
                                if (err) throw err;
                                res();
                            });
                        }, 10000);
                    } catch (err) {
                        console.error(err);
                        rej(err);
                    }
                })
        )
    );
}