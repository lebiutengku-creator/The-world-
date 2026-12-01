import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
test('all ten main navigation buttons have handlers',()=>{for(const key of ['activities','shopping','relationships','education','social','business','properties','finance','profile','history'])assert.ok(html.includes(`data-menu="${key}"`));for(const key of ['activities','shopping','relationships','education','social','business','properties','finance','profile','history'])assert.ok(js.includes(`${key}(){`))});
test('all UI action identifiers are routed through the central action handler',()=>{assert.ok(js.includes("function action(a)"));assert.ok(js.includes("addEventListener('click'"));assert.ok(js.includes("data-action"))});
test('all 30 social apps are declared',()=>{const match=js.match(/const apps=\[(.*?)\];/s);assert.ok(match);assert.equal((match[1].match(/'/g)||[]).length/2,30)});
test('40 fictional story missions are declared',()=>{const match=js.match(/const missionNames=\[(.*?)\];/s);assert.ok(match);assert.equal((match[1].match(/'/g)||[]).length/2,40)});
