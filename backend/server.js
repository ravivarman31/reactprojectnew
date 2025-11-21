import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose';
import authRoute from './Routes/authRoute.js';




const server = express();
dotenv.config()

const PORT = process.env.PORT||5001
server.use(cors())
server.use(express.json())
server.use('/api/Asset', authRoute)


//mongoose DP connection
mongoose.connect(process.env.MONGO_URL)
.then(() => {console.log("Db Connected")})
.catch(() => {console.log("some thing error");
})


server.listen(PORT, () => {
    console.log(`server connected at http://localhost:${PORT}`);
    
})