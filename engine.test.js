import test from 'node:test';
import assert from 'node:assert/strict';
import {freshState,spend,earn,buy,buyProperty,newBusiness,mission,validateState,advance,createRelative} from '../src/engine.js';
import {catalogueCount,itemAt,searchCatalogue} from '../src/catalog.js';

test('fresh state has valid balances and HUD values',()=>{const s=freshState();assert.equal(s.wallet,2500);assert.equal(s.bank,10000);assert.equal(s.health,100);assert.ok(validateState(s))});
test('spend prevents negative wallet',()=>{const s=freshState();assert.equal(spend(s,3000),false);assert.equal(s.wallet,2500);assert.equal(spend(s,500),true);assert.equal(s.wallet,2000)});
test('earn and buy update wallet and inventory',()=>{const s=freshState();earn(s,1000);assert.equal(buy(s,{name:'Test shoes',price:700}),true);assert.equal(s.wallet,2800);assert.equal(s.inventory.length,1)});
test('property purchase creates rent-bearing asset',()=>{const s=freshState();assert.equal(buyProperty(s,{name:'Apartment',price:1000}),true);assert.equal(s.properties[0].rent,2)});
test('company registration validates funds and name',()=>{const s=freshState();assert.equal(newBusiness(s,'Atlas Group'),true);assert.equal(s.businesses.length,1);assert.equal(newBusiness(s,''),false)});
test('clock advances and rolls over days',()=>{const s=freshState();advance(s,20);assert.equal(s.day,2);assert.equal(s.hour,4)});
test('family member is recorded',()=>{const s=freshState();createRelative(s,'Alex','Sibling');assert.equal(s.family.length,1);assert.equal(s.relationships.length,1)});
test('catalogue has more than two million virtual variants',()=>{assert.ok(catalogueCount()>2000000)});
test('catalogue generation is deterministic',()=>{assert.deepEqual(itemAt('fashion',42),itemAt('fashion',42));assert.ok(itemAt('fashion',42).name)});
test('catalogue search returns requested page size',()=>{assert.equal(searchCatalogue('homes','',0,12).length,12)});
test('mission result always preserves valid state',()=>{const s=freshState();mission(s,{name:'Story arc',reward:600,hours:2});assert.ok(validateState(s));assert.ok(s.day>=1)});
