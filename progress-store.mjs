// Only the automated tests use an in-memory database.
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
      async put(id,data,updated,expected){
        const rows=expected===0
          ? await run('INSERT INTO progress (id,data,updated) VALUES (?,?,?) ON CONFLICT(id) DO NOTHING RETURNING updated',[id,data,updated])
          : await run('UPDATE progress SET data=?, updated=? WHERE id=? AND updated=? RETURNING updated',[data,updated,id,expected]);
        return rows.length===1;
      }
    };
  }
  if (env.TURSO_DATABASE_URL || env.TURSO_AUTH_TOKEN) throw new Error('Set both Turso secrets.');
  if (env.GRE_DB_PATH!==':memory:') return {kind:'unconfigured'};
  const {DatabaseSync}=await import('node:sqlite');
  const db=new DatabaseSync(':memory:');
  db.exec(table);
  return {
    kind:'sqlite',
    async get(id){return db.prepare('SELECT data, updated FROM progress WHERE id=?').get(id);},
    async put(id,data,updated,expected){
      return Boolean(expected===0
        ? db.prepare('INSERT OR IGNORE INTO progress VALUES (?,?,?)').run(id,data,updated).changes
        : db.prepare('UPDATE progress SET data=?, updated=? WHERE id=? AND updated=?').run(data,updated,id,expected).changes);
    }
  };
}
