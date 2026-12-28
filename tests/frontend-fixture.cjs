const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
function fixture(extra={}) {
    const nodes = new Map();
    const node = () => ({value:'', textContent:'', dataset:{}, classList:{add(){},remove(){},toggle(){}}, appendChild(){}, addEventListener(){}, setAttribute(){},focus(){}});
    const document = {addEventListener(){}, querySelectorAll(){return []}, createElement:node, getElementById(id){if(!nodes.has(id)) nodes.set(id,node());return nodes.get(id)}};
    const ctx = vm.createContext({document,console:{error(){},warn(){},log(){}}, ...extra});
    const run = expr => vm.runInContext(expr,ctx);run(fs.readFileSync(require.resolve('../app.js'),'utf8'));return {run,document,ctx};
}
module.exports={test,assert,fixture};
