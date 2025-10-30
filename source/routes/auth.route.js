import express from "express";

import {signup , login , logout , update} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup" , signup);

router.post("/login" , login);

router.post("/logout" , logout);

router.put("/update" , protectRoute ,  update);


export default router;
