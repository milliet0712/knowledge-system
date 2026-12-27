import {limits,studyDate} from '../js/limits.js'
export const quotaTable=sql=>sql('CREATE TABLE IF NOT EXISTS study_usage(name TEXT,kind TEXT,d TEXT,n INTEGER,PRIMARY KEY(name,kind))')
export async function allowance(sql,user,now,kind){
 const d=studyDate(now)
 const result={d,until:user.until,review:0,quiz:0,allowed:true}
 if(user.until>now)return result
 if(kind==='compare')result.allowed=false
 if(kind==='review'||kind==='quiz'){
  const taken=await sql(`INSERT INTO study_usage(name,kind,d,n) VALUES(?,?,?,1)
   ON CONFLICT(name,kind) DO UPDATE SET n=CASE WHEN d=excluded.d THEN n+1 ELSE 1 END,d=excluded.d
   WHERE d<excluded.d OR (d=excluded.d AND n<?) RETURNING n`,user.name,kind,d,limits[kind]).first()
  result.allowed=!!taken
 }
 const {results}=await sql('SELECT kind,n FROM study_usage WHERE name=? AND d=?',user.name,d).all()
 for(const row of results)result[row.kind]=row.n
 return result
}
