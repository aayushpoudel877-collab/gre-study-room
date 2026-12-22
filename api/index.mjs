import {server} from '../server.mjs';

export default (req,res)=>{ server.emit('request',req,res); };
