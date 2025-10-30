import express from "express"; 
import dotenv from "dotenv";
import connectDB from "./lib/db.js";

dotenv.config();

import authRoute from "./routes/auth.route.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth" , authRoute);


const PORT = process.env.PORT ;
const server = app.listen(PORT, () => {
    const { address, port } = server.address();
    console.log(`Server running at http://${address === '::' ? 'localhost' : address}:${port}`);
    connectDB();
});