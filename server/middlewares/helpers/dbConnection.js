// Import necessary modules
const mongoose = require("mongoose");
const Fawn = require("fawn");

// Export a function to establish database connection
module.exports = () => {
    const self = module.exports;
    mongoose
        .connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useCreateIndex: true,
            useUnifiedTopology: true,
            useFindAndModify: false
        })
        .then(() => console.log("DB Connected"))
        .catch(err => {
            console.error(
                "Failed to connect to the database on startup - retrying in 5 sec"
            );
            // Retry connection after 5 seconds
            setTimeout(self, 5000);
        });
        // Initialize Fawn for transactions
        return Fawn.init(mongoose,process.env.TRANS_COLL)
};