import mongoose from "mongoose";


type ConnectionObject = {
    isConnected?: number 
}

const connection: ConnectionObject = {}

async function dbConnect(): Promise<void>{
    if (connection.isConnected){
        console.log("already connected")
        return
    }

    try{
        const mongoUri = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.MONGODB_URI ?? ""

        await mongoose.connect(mongoUri)
        connection.isConnected = mongoose.connection.readyState

        console.log("db connected succcesfully")
    }   catch(error){
        console.log("db connection failed", error)
        throw new Error("db connection failed")

    }



}


export default dbConnect;