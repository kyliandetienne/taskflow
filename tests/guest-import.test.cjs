const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function fixture({ accept = true, sessionId = "fixture-A" } = {}) {
    const user = { id: "fixture-A", email: "alice@example.invalid" };
    const entries = [["todo-categories", JSON.stringify(["Example"])], ["todo-tasks", JSON.stringify([{id:"g1", text:"Example task", category:"Example"}])], ["undefined", "foreign-value"]];
    const store = new Map(entries), reads = [], writes = [], prompts = [], rows = [], queries = [];
    const localStorage = { getItem(k) { reads.push(k); return store.get(String(k)) ?? null; }, setItem(k,v) {writes.push(String(k));store.set(String(k), String(v));}, removeItem(k) {writes.push(String(k));store.delete(String(k));} };
    const client = { auth: { async getSession() { return {data:{session:sessionId ? {user:{...user,id:sessionId}} : null}}; } }, from(table) {queries.push(table);return {select:()=>({eq(){return this},order(){return this},limit(){return this},gt(){this.next=true;return this},then(resolve){resolve({data:table === "categories" && !this.next ? [{id:"c-1",name:"Example"}] : []})}}),insert:async batch=>{rows.push(...batch);return {error:null};}}} };
    const ctx = vm.createContext({user, client, localStorage, document:{addEventListener(){},getElementById(){return {};},querySelectorAll(){return [];}}, confirm(message){prompts.push(message);return accept;}, console:{log(){},warn(){},error(){}}});
    const run = expr=>vm.runInContext(expr, ctx);
    const source = fs.readFileSync(require.resolve("../app.js"), "utf8");
    run(source);
    run(`supabaseClient=client;currentUser=user;currentMode="cloud";loadCloudData=loadProfile=async()=>{};renderAll=showMainApp=showAuthGate=updateAuthUI=showToast=()=>{}`);
    return {run,user,client,store,entries,reads,writes,prompts,rows,queries};
}

test('cloud session never reads or transfers guest storage', async () => {
    const f = fixture();
    await f.run('setCloudUser(user)');
    assert.deepEqual([f.reads, f.writes, f.prompts, f.queries], [[], [], [], []]);
});

test('guest import is explicitly paused without cloud calls or local changes', async () => {
    const f = fixture();
    f.client.rpc = () => assert.fail('unexpected RPC');
    f.run('let notice; showToast = text => { notice = text; };');
    await f.run('handleExplicitGuestImport()');
    assert.deepEqual([f.reads, f.writes, f.prompts, f.queries], [[], [], [], []]);
    assert.equal(f.run('notice'), f.run("t('cloudMigrationRequired')"));
    assert.deepEqual([...f.store], f.entries);
});

test('cloud category deletion is explicitly paused without deleting tasks or making requests', async () => {
    const f = fixture();
    f.client.rpc = () => assert.fail('unexpected RPC');
    f.run(`categories=['Example']; tasks=[{id:'g1',category:'Example'}];
        categoryMap=new Map([['Example','c-1']]); let notice; showToast = text => { notice = text; };`);
    await f.run("deleteCategory('Example')");
    assert.deepEqual([f.writes, f.prompts, f.queries], [[], [], []]);
    assert.equal(f.run('tasks[0].id'), 'g1');
    assert.equal(f.run('categories[0]'), 'Example');
    assert.equal(f.run('notice'), f.run("t('cloudMigrationRequired')"));
});

test('guest category deletion still requires confirmation and saves the remaining local data', async () => {
    const f = fixture();
    f.run(`currentMode='guest'; currentUser=null; currentCategory='Example';
        categories=['Example','Keep']; tasks=[{id:'g1',category:'Example'},{id:'g2',category:'Keep'}];`);
    await f.run("deleteCategory('Example')");
    assert.equal(f.prompts.length, 1);
    assert.deepEqual(f.queries, []);
    assert.deepEqual(JSON.parse(f.store.get('todo-categories')), ['Keep']);
    assert.deepEqual(JSON.parse(f.store.get('todo-tasks')).map(task => task.id), ['g2']);
});

for (const outcome of ["success", "cancel", "error"]) {
    test(`delete account: ${outcome} leaves guest and unrelated data untouched`, async () => {
        const f = fixture({accept: outcome !== "cancel"});
        const calls = [];
        f.client.rpc = async name => { calls.push(name); return {error: outcome === "error" ? new Error("fixture") : null}; };
        f.client.auth.signOut = async () => { calls.push("signOut"); return {error:null}; };
        await f.run("deleteAccount()");
        assert.equal(f.prompts.length, 1);
        assert.deepEqual(calls, outcome === "cancel" ? [] : outcome === "error" ? ["delete_my_account"] : ["delete_my_account", "signOut"]);
        assert.deepEqual(f.writes, []);
        assert.deepEqual([...f.store], f.entries);
        assert.equal(f.reads.some(k => String(k) === "undefined"), false);
    });
}
