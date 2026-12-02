const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const source=html.match(/function splitHours\(value\)\{.*?\}\}/s);
assert.ok(source);
const context=vm.createContext({});
vm.runInContext(source[0],context);
for(const [value,h,m] of [[0,0,0],[1.999,2,0],[7.999,8,0],[1.5,1,30],[.999,1,0],[.01,0,1]]){
 test('KFA split '+value,()=>{const result=context.splitHours(value);assert.equal(result.h,h);assert.equal(result.m,m);});
}
test('both modal paths use normalized split',()=>assert.equal((html.match(/splitHours\(kfaDefault\(\)\)/g)||[]).length,2));
