export const freshState=()=>({
 name:'New Citizen',wallet:2500,bank:10000,health:100,energy:100,rep:0,followers:12,
 day:1,hour:8,minute:0,age:18,alive:true,cheat:false,occupation:'Unemployed',education:'Not enrolled',
 properties:[],businesses:[],inventory:[],relationships:[],family:[],posts:[],messages:[],history:[],
 portfolio:[],legalStatus:'Clear',prisonDays:0,school:null,stats:{work:0,study:0,transactions:0,fame:0,missions:0,travel:0}
});
export const money=n=>'RM '+Math.floor(n).toLocaleString('en-MY');
export function addLog(s,msg){s.history.unshift({day:s.day,text:msg});s.history=s.history.slice(0,300)}
export function advance(s,hours=1){s.hour+=hours;while(s.hour>=24){s.hour-=24;s.day++;s.energy=Math.min(100,s.energy+25);if(s.businesses.length)s.businesses.forEach(b=>{b.cashflow+=Math.max(0,b.staff*25+80);s.bank+=Math.max(0,b.staff*25+80)})}}
export function canPay(s,n){return s.wallet>=n}
export function spend(s,n){if(!canPay(s,n))return false;s.wallet-=n;s.stats.transactions++;return true}
export function earn(s,n){s.wallet+=n;return n}
export function buy(s,item){if(!spend(s,item.price))return false;s.inventory.push({...item});addLog(s,`Purchased ${item.name} for ${money(item.price)}.`);return true}
export function buyProperty(s,p){if(!spend(s,p.price))return false;s.properties.push({...p,rent:Math.floor(p.price*.002)});addLog(s,`Purchased ${p.name} for ${money(p.price)}.`);return true}
export function newBusiness(s,name){if(!name||!spend(s,1000))return false;s.businesses.push({id:Date.now(),name,cashflow:0,staff:0,wage:120,morale:75});addLog(s,`Registered ${name}.`);return true}
export function mission(s,m){ // Abstract fictional story resolution only.
 const success=Math.random()>.35;
 if(success){earn(s,m.reward);s.stats.missions++;s.rep+=2;addLog(s,`Completed fictional story arc "${m.name}" and received ${money(m.reward)}.`)}
 else{const loss=Math.min(s.wallet,Math.round(m.reward*.08));s.wallet-=loss;s.rep=Math.max(-100,s.rep-2);s.legalStatus='Under investigation';addLog(s,`Story arc "${m.name}" failed. A fictional investigation began; ${money(loss)} was lost.`)}
 advance(s,Math.max(1,m.hours||2));return success;
}
export function killCharacter(s){s.alive=false;s.health=0;addLog(s,'This character life ended. The story is preserved in the family and history records.');}
export function createRelative(s,name,role){const r={id:Date.now()+Math.random(),name,role,age:0,relationship:50};s.family.push(r);s.relationships.push({name,role,level:50});addLog(s,`${name} was added to the family tree as ${role}.`);return r}
export function validateState(s){return Number.isFinite(s.wallet)&&Number.isFinite(s.bank)&&s.health>=0&&s.health<=100&&Array.isArray(s.history)&&Array.isArray(s.inventory)}
