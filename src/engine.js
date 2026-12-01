export const SAVE_KEY="theWorldsSave";
export const freshState=()=>({
 name:"New Citizen",wallet:2500,bank:10000,health:100,energy:100,rep:0,followers:12,day:1,hour:8,age:18,alive:true,cheat:false,
 occupation:"Unemployed",education:"Not enrolled",city:"Kuala Lumpur",country:"Malaysia",
 properties:[],businesses:[],inventory:[],relationships:[],family:[],posts:[],messages:[],history:[],portfolio:{},market:{},legalStatus:"Clear",
 stats:{work:0,study:0,transactions:0,fame:0,travel:0}
});
export const money=n=>"RM "+Math.floor(Number(n)||0).toLocaleString("en-MY");
export function loadState(){try{const old=JSON.parse(localStorage.getItem(SAVE_KEY));if(!old)return freshState();const base=freshState();return {...base,...old,stats:{...base.stats,...old.stats},portfolio:old.portfolio||{},market:old.market||{},properties:old.properties||[],businesses:old.businesses||[],relationships:old.relationships||[],posts:old.posts||[],history:old.history||[]}}catch{return freshState()}}
export function addLog(s,text){s.history.unshift({day:s.day,text});s.history=s.history.slice(0,500)}
export function saveState(s){localStorage.setItem(SAVE_KEY,JSON.stringify(s))}
export function spend(s,n){n=Math.max(0,Number(n)||0);if(s.wallet<n)return false;s.wallet-=n;s.stats.transactions++;return true}
export function earn(s,n){n=Math.max(0,Number(n)||0);s.wallet+=n;return n}
export function advance(s,h=1){s.hour+=h;while(s.hour>=24){s.hour-=24;s.day++;s.energy=Math.min(100,s.energy+20);s.businesses.forEach(b=>{const income=Math.max(0,b.staff*45+b.dailyIncome);b.cash+=income;s.bank+=income})}}
export function buyProperty(s,p){if(!spend(s,p.price))return false;s.properties.push({...p,ownedDay:s.day});addLog(s,`Acquired ${p.name} in ${p.place}.`);return true}
export function createBusiness(s,name,sector){if(!name||!spend(s,1000))return false;s.businesses.push({name,sector,staff:0,cash:0,dailyIncome:120,morale:75});addLog(s,`Registered ${name} (${sector}).`);return true}
