import express from 'express';
import userRoute from './routes/userRoute.js';
import userDashboard from './routes/userDashboard.js'
import morgan from 'morgan';
import connectDB from './database/connectDB.js';
import globalErrorHandler from './middleware/errorHandler.js';
import auth from './middleware/auth.js';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';
import cookieParser from 'cookie-parser'

const port = process.env.PORT;
const app = express();

connectDB();

app.use(helmet());
app.use(cors( {
  origin: 'http://localhost:5173', 
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req,res) => {
  res.send('Ⓑⓨⓣⓔⓢ & Ⓑⓘⓣⓔⓢ one byte and one bite at a time.');
});

app.use('/api/v1/user', userRoute);
app.use('/api/v1/dashboardRecipe', auth, userDashboard);

app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Running @ http://localhost:${port}`)
});