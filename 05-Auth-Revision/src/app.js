import express from 'express'
import morgan from 'morgan'
import authRouther from './routes/auth.routes.js';

const app= express();




app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth",authRouther);


export default app;