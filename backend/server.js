import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import notesRouter from './routes/notes.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();
const app = express();
app.use(express.json({limit: '5mb'}));
app.use(cors());

app.use('/api/notes', notesRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> app.listen(PORT, ()=> console.log(`Server running on ${PORT}`)))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
