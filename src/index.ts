import app from './app';
import http from 'http';


const serverConfig = ()=>{
    try{
        const server = http.createServer(app);
        server.listen(3000);
        console.log('server started');
    } catch(error){
        console.log(error);
    }
}
serverConfig();