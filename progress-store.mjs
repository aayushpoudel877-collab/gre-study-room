// Progress storage for cross-device sync. Local SQLite file by default (built into Node, free, no install);
// Turso's free hosted SQLite when TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are set.
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const table='CREATE TABLE IF NOT EXISTS progress (id TEXT PRIMARY KEY, data TEXT NOT NULL, updated INTEGER NOT NULL)';
export const validSyncId=id=>/^[a-f0-9]{32}$/.test(id);

export async function openStore(env=process.env){
  if (env.TURSO_DATABASE_URL && env.TURSO_AUTH_TOKEN){
    const url=new URL(env.TURSO_DATABASE_URL.replace(/^libsql:/,'https:'));
    if (url.protocol!=='https:') throw new Error('TURSO_DATABASE_URL must be a libsql:// or https:// address.');
    const run=async(sql,args=[])=>{
      const response=await fetch(new URL('/v2/pipeline',url),{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
        headers:{Authorization:'Bearer '+env.TURSO_AUTH_TOKEN,'Content-Type':'application/json'},
        body:JSON.stringify({requests:[{type:'execute',stmt:{sql,args:args.map(value=>typeof value==='number'?{type:'integer',value:String(value)}:{type:'text',value})}},{type:'close'}]})
      });
      if (!response.ok) throw new Error('Turso responded '+response.status);
      const result=(await response.json()).results?.[0];
      if (result?.type!=='ok') throw new Error('Turso query failed');
      return result.response.result.rows.map(row=>row.map(cell=>cell.value));
    };
    await run(table);
    return {
      kind:'turso',
      async get(id){ const [row]=await run('SELECT data, updated FROM progress WHERE id = ?',[id]); return row?{data:row[0],updated:Number(row[1])}:null; },
      async put(id,data,updated){ await run('INSERT INTO progress (id, data, updated) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated = excluded.updated',[id,data,updated]); }
    };
  }
  const { DatabaseSync }=await import('node:sqlite');
  const file=env.GRE_DB_PATH||'./data/progress.db';
  if (file!==':memory:') mkdirSync(dirname(file),{recursive:true});
  const db=new DatabaseSync(file);
  db.exec(table);
  const read=db.prepare('SELECT data, updated FROM progress WHERE id = ?');
  const write=db.prepare('INSERT INTO progress (id, data, updated) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated = excluded.updated');
  return {
    kind:'sqlite',
    async get(id){ const row=read.get(id); return row?{data:row.data,updated:Number(row.updated)}:null; },
    async put(id,data,updated){ write.run(id,data,updated); }
  };
}
