import {spawn} from 'node:child_process';
import {openSync, closeSync, readFileSync} from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';

const base='http://127.0.0.1:'+(process.env.PORT||3000);
async function ready(){
  try {
    const res=await fetch(base+'/api/status',{signal:AbortSignal.timeout(1500)});
    return res.status===401 || (res.ok && (await res.json()).tutor);
  } catch { return false; }
}
if(!await ready()){
  const file='/tmp/gre-study-room.log';
  const log=openSync(file,'w',0o600);
  const child=spawn(process.execPath,['server.mjs'],{detached:true,stdio:['ignore',log,log]});
  closeSync(log);
  child.unref();
  for(let i=0;i<100;i++){
    await wait(350);
    if(await ready()){
      console.log('GRE Study Room is ready on private port 3000.');
      process.exit(0);
    }
    if(child.exitCode!==null || child.signalCode) break;
  }
  const error=readFileSync(file,'utf8').split('\n').find(line=>/^(Type)?Error:/.test(line));
  throw new Error(error||'Study server did not start. Inspect /tmp/gre-study-room.log.');
}
