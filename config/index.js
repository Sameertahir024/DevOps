import { config } from "dotenv";
config()
const confi = {
     port : process.env.PORT || 3000, 
     MONGO_URL: process.env.MONGO_URL,
     NODE_ENV : process.env.NODE_ENV,
     WHITELIST_ORIGINS: process.env.WHITELIST_ORIGINS
} 
export default confi