import express, {type Request, type Response} from 'express';

const app = express();
const port = 3001;

app.use (express.json());

app.get('/',(req: Request, res: Response)=>{
    res.send('Hello World');
});



app.listen(port,()=>{
    console.log("Server esta levantado en esta URL : http://localhost: "+port);
});
