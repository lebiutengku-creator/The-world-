// Deterministic virtual catalogue: millions of combinations without storing millions of rows.
const categories = {
  fashion:{label:'Fashion & Footwear',nouns:['Sneakers','Leather Shoes','Designer Hoodie','Tailored Suit','Handbag','Sunglasses','Watch','Jewellery'],brands:['Aurelia','Northstar','Maison Vale','Vanta','Crownline','Atelier 09','Monarch','Velour'],styles:['Classic','Limited Edition','Minimal','Signature','Heritage','Runway','Sport','Custom'],materials:['Leather','Canvas','Suede','Titanium','Gold-tone','Silk','Wool','Carbon']},
  homes:{label:'Homes & Estates',nouns:['Studio Apartment','City Apartment','Family House','Penthouse','Beach Villa','Private Estate','Mountain Lodge','Commercial Tower'],brands:['Central District','North Shore','Old Quarter','Golden Hills','Lakefront','West End','Harbour View','Royal Gardens'],styles:['Modern','Heritage','Minimalist','Mediterranean','Contemporary','Industrial','Classic','Ultra-Luxury'],materials:['Concrete','Glass','Stone','Timber','Steel','Marble','Brick','Composite']},
  vehicles:{label:'Vehicles & Transport',nouns:['Sports Car','Grand Tourer','Electric Sedan','Motorcycle','SUV','Classic Coupe','Yacht','Private Jet'],brands:['Apex','Monarch','Velox','Northstar','Vanguard','Solstice','Crown','Aster'],styles:['Touring','Performance','Executive','Luxury','Sport','Heritage','Limited','Custom'],materials:['Aluminium','Carbon','Leather','Steel','Composite','Titanium','Wood','Ceramic']},
  business:{label:'Business & Services',nouns:['Cafe','Restaurant','Hotel','Retail Store','Technology Firm','Logistics Company','Media Studio','Property Group'],brands:['Summit','Redline','Silver Oak','Atlas','Meridian','Crescent','Vertex','Pioneer'],styles:['Independent','Premium','Regional','National','Boutique','Franchise','Digital','Enterprise'],materials:['Hospitality','Retail','Technology','Finance','Logistics','Media','Property','Food']},
  collectibles:{label:'Collectibles & Lifestyle',nouns:['Art Piece','Rare Book','Timepiece','Instrument','Camera','Furniture Set','Sports Memorabilia','Decorative Sculpture'],brands:['Gallery One','Archive House','Aurelia','Monarch','Foundry','Atelier 09','Northstar','Crownline'],styles:['Vintage','Modern','Limited','Signed','Restored','Collector','Signature','Custom'],materials:['Wood','Steel','Gold-tone','Glass','Paper','Canvas','Ceramic','Carbon']}
};
const pick=(a,n)=>a[n%a.length];
export function catalogueCount(){return Object.values(categories).reduce((sum,c)=>sum+c.nouns.length*c.brands.length*c.styles.length*c.materials.length*1000,0)}
export function itemAt(category,index){
 const c=categories[category]; if(!c)return null;
 const total=c.nouns.length*c.brands.length*c.styles.length*c.materials.length*1000;
 let n=((index%total)+total)%total;
 const serial=n%1000;n=Math.floor(n/1000);
 const material=pick(c.materials,n%8);n=Math.floor(n/8);
 const style=pick(c.styles,n%8);n=Math.floor(n/8);
 const brand=pick(c.brands,n%8);n=Math.floor(n/8);
 const noun=pick(c.nouns,n%8);
 const price=100+((index*7919)%5000000);
 return {id:`${category}-${index}`,name:`${brand} ${style} ${material} ${noun} #${serial+1}`,category,price};
}
export function searchCatalogue(category,query='',page=0,size=30){
 const out=[];const q=query.toLowerCase();
 // Deterministic scan over a bounded window; page controls browsing.
 for(let i=page*size;i<page*size+size;i++){const item=itemAt(category,i);if(!q||item.name.toLowerCase().includes(q))out.push(item)}
 return out;
}
export const catalogueCategories=categories;
