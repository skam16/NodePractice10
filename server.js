import {dirname} from 'path';
import path from 'path';
import {logger} from './middleware/logEvents.js';
import {fileURLToPath} from 'url';
import express from 'express';
import cors from 'cors';
import corsOptions from './config/corsOptions.js';
import errorHandler from './middleware/errorHandler.js'

import {router as routerRoot} from './routes/root.js';
import {router as routerApiEmployees} from './routes/api/employees.js';
import {router as routerRegister} from './routes/register.js';
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = process.env.PORT || 3500;

//custom middleware logger
app.use(logger);

//CORS
app.use(cors(corsOptions));

//built in middleware
// urlencoded data i.e form data
//'content-type: application/x-www-form-urlencoded'
app.use(express.urlencoded({extended: false}));

// built in middleware for JSON
app.use(express.json());

// serve static files apply styles
app.use(express.static(path.join(__dirname,'/public')));

//routes
app.use('/',routerRoot);
app.use('/register',routerRegister);
app.use('/employees',routerApiEmployees);



app.all('*splat',(req,res)=>{
    res.status(404);
    if(req.accepts('html')){
         res.sendFile(path.join(__dirname,'views','404.html'));
    } else if (req.accepts('.json')){
        res.join({error: "404 Not Found"});
    } else{
        res.type('txt').send("404 Not Found");
    }

});

app.use(errorHandler);

app.listen(PORT,()=> console.log(`Server running on port ${PORT}`));