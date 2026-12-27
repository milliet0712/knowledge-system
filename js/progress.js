// Local activity only. Never store account identifiers, typed answers or note contents here.
import {studyDate} from './limits.js'
const key='zhiyu-activity-v1'
let memory={days:{},recent:[],goal:10}
export function activity(){
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(saved?.days&&Array.isArray(saved.recent)&&Number.isInteger(saved.goal))memory=saved
 }catch{}
 return memory
}
function edit(fn){
 const a=activity()
 fn(a)
 try{localStorage.setItem(key,JSON.stringify(a));return true}catch{return false}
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
