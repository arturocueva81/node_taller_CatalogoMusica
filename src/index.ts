import express, {type Request, type Response} from 'express';
import 'dotenv/config';
import albumesRouter from './routes/albumes.js';
import cancionesRouter from './routes/canciones.js'

const app = express();
const port = 3001;

app.use (express.json());

app.get('/',(req: Request, res: Response)=>{
    res.send('Hello World');
});

app.use('/albumes', albumesRouter);
app.use('/canciones', cancionesRouter);

app.listen(port,()=>{
    console.log("Server esta levantado en esta URL : http://localhost: "+port);
});
