const mongoose = require('mongoose')
let dns = require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
let connection = async() =>{
    try {
        if (!process.env.MONGODBURL) {
            throw new Error("MONGODBURL is not configured")
        }
        await mongoose.connect(process.env.MONGODBURL)
        console.log("db connected")
        return mongoose.connection
    }
    catch(error){
        console.log(error.message)
        throw error
    }
}
module.exports = connection