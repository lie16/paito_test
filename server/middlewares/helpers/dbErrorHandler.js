"use strict";

// Helper function to extract unique error message from Mongoose error
const uniqueMessage = e => {
    let s;
    try {
        let r = e.message.substring(e.message.lastIndexOf(".$") + 2, e.message.lastIndexOf("_1"));
        s = r.charAt(0).toUpperCase() + r.slice(1) + " already exists";
    } catch (e) {
        s = "Unique field already exists";
    }
    return s;
};

// Export the error handler middleware
exports.errorHandler = (e => {
    let s = "";
    // Handle Mongoose duplicate key error
    if (e.code) {
        switch (e.code) {
            case 11e3:
            case 11001:
                s = uniqueMessage(e);
        }
    } else {
        // Handle Mongoose CastError for ObjectId
        if (-1 !== e.message.indexOf("Cast to ObjectId failed")) {
            s = "No data found";
        }
        // Handle Mongoose validation errors
        for (let r in e.errors) {
            if (e.errors[r].message) {
                s = e.errors[r].message;
            }
        }
    }
    // Remove "Path" prefix from error messages if present
    if (s.includes("Path")) {
        s = s.slice(6);
    }
    return s;
});