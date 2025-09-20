const Notification = require("../../models/Notification")
const SocketMapping = require("../../models/SocketMapping")
const {dropRight} = require("lodash")

// This module exports an asynchronous function that creates and sends notifications to an admin.
module.exports = async (io, adminId,notificationObj) => {
    // Notify the admin through socket.io
    // First, save the notification
    let notificationObjOfAdmin = await Notification.findOne({ admin:adminId })
    if (!notificationObjOfAdmin) {
        // Create new notification if none exists for the admin
        notificationObjOfAdmin = new Notification({
            admin:adminId,
            notifications: [notificationObj],
            noOfUnseen: 1
        })
        await notificationObjOfAdmin.save()
    } else {
        // Add new notification to existing ones
        let notifications = notificationObjOfAdmin.notifications
        notifications.unshift(notificationObj)
        notificationObjOfAdmin.noOfUnseen += 1
        // Limit the number of stored notifications
        if (notificationObjOfAdmin.noOfUnseen < 20 && notifications.length > 20) {
            notificationObjOfAdmin.notifications = dropRight(notifications, notifications.length - 20 )
        }
        await notificationObjOfAdmin.save()
    }
    // Now notifying to the admin    
    let socketUser = await SocketMapping.find({ user:adminId })
    if (socketUser.length) {
        // For every logged-in user, emit a notification
        socketUser.forEach(u => {
            io.to(u.socketId).emit('notification', { noOfUnseen: notificationObjOfAdmin.noOfUnseen });
        })
    }
}