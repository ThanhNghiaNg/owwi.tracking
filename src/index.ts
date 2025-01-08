import { Request, Response } from 'express';
import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import eventRoutes from './routes/event';
import cors from 'cors';

const app = express();
require('dotenv').config()

const PORT = process.env.PORT;
const DATABASE_URI = process.env.DATABASE_URI || "";
const ALLOW_ORIGINS = process.env.ALLOW_ORIGINS || "";
console.log(ALLOW_ORIGINS ? ALLOW_ORIGINS.split(',') : true,)
app.use(express.json());
app.use(bodyParser.json());
app.use(
    cors({
        origin: ALLOW_ORIGINS ? ALLOW_ORIGINS.split(',') : true,
        credentials: true,
        methods: ['POST, PUT, PATCH, DELETE, GET']
    }
    ));


app.get('/', (req: Request, res: Response) => {
    res.send('Hello World');
});
app.use('/event', eventRoutes);

mongoose.connect(DATABASE_URI).then(() => {
    console.log('Connected to database');
    app.listen(PORT || 5000, () => {
        console.log(`Server is running on port ${PORT}`);
    })
}).catch((error) => {
    console.log("Failed to connect to database", error);
})

export default app;