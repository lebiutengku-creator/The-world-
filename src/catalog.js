import {brands} from "./world-data.js";
const groups={
 fashion:["Sneakers","Leather shoes","Hoodie","Tailored suit","Handbag","Sunglasses","Watch","Jewellery"],
 electronics:["Smartphone","Laptop","Tablet","Camera","Headphones","Game console","Television","Smartwatch"],
 vehicles:["Sedan","SUV","Sports car","Motorcycle","Electric car","Classic coupe","Yacht","Private aircraft"],
 lifestyle:["Furniture set","Artwork","Rare book","Musical instrument","Fitness equipment","Travel luggage","Kitchen appliance","Collectible"]
};
export const categories=groups;
export function itemAt(category,index){const names=groups[category];if(!names)return null;const n=((index%100000)+100000)%100000;const brand=brands[Math.floor(n/8)%brands.length];const type=names[n%names.length];const price=100+((n*7919)%350000);return {id:category+"-"+n,name:brand+" "+type+" · Edition "+(n+1),category,price}}
export function searchCatalogue(category,q="",page=0,size=20){const out=[];for(let i=page*size;i<(page+1)*size;i++){const x=itemAt(category,i);if(!q||x.name.toLowerCase().includes(q.toLowerCase()))out.push(x)}return out}
