import {studyDate} from './limits.js'
import {records,save} from './learning.js'
export function activity(){return records.log}
function edit(fn){
 fn(records.log)
 save()
 return true
}
export function recordAttempt(kind,correct=false){
 edit(a=>{
  const day=a.days[studyDate()]??={quiz:0,correct:0,past:0}
  day[kind]++
  if(kind==='quiz'&&correct)day.correct++
 })
}
export function remember(id){
 edit(a=>{a.recent=[id,...a.recent.filter(x=>x!==id)].slice(0,5)})
}
export const clearRecent=()=>edit(a=>{a.recent=[]})
export const setGoal=n=>Number.isInteger(n)&&n>0&&n<=100&&edit(a=>{a.goal=n})
export function summary(reviews,log,now=Date.now()){
 const date=i=>studyDate(now-i*86400000)
 const days=[...new Set([...Object.keys(reviews),...Object.keys(log)])]
 const day=d=>{
  const {quiz=0,past=0,correct=0}=log[d]||{}
  const review=reviews[d]||0
  return {date:d,review,quiz,past,correct,total:review+quiz+past}
 }
 const week=Array.from({length:7},(_,i)=>day(date(6-i)))
 const active=days.filter(d=>day(d).total>0&&d<=date(0))
 let streak=0
 const start=week[6].total?0:1
 while(streak<active.length&&day(date(start+streak)).total)streak++
 return {week,streak,days:active.length,today:week[6]}
}
