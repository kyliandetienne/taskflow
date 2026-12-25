const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function fixture({ accept = true, sessionId = "fixture-A" } = {}) {
    const user = { id: "fixture-A", email: "alice@example.invalid" };
    const entries = [["todo-categories", JSON.stringify(["Example"])], ["todo-tasks", JSON.stringify([{id:"g1", text:"Example task", category:"Example"}])], ["undefined", "foreign-value"]];
    const store = new Map(entries), reads = [], writes = [], prompts = [], rows = [], queries = [];
    const localStorage = { getItem(k) { reads.push(k); return store.get(String(k)) ?? null; }, setItem(k,v) {writes.push(String(k));store.set(String(k), String(v));}, removeItem(k) {writes.push(String(k));store.delete(String(k));} };
    const client = {
        auth: { async getSession() { return {data:{session:sessionId ? {user:{...user,id:sessionId}} : null}}; } },
        async rpc(name, args) { queries.push(name); assert.equal(name,'import_guest_tasks'); assert.equal(args.p_recipient_id,user.id); rows.push(...args.p_tasks); return {data:true}; }
    };
    const ctx = vm.createContext({user, client, localStorage,
        crypto:{randomUUID:require('node:crypto').randomUUID}, navigator:{locks:{request:async (name,callback)=>callback()}},
        document:{addEventListener(){},getElementById(){return {};},querySelectorAll(){return [];}},
        confirm(message){prompts.push(message);return accept;}, console:{log(){},warn(){},error(){}}});
    const run = expr=>vm.runInContext(expr, ctx);
    const source = fs.readFileSync(require.resolve("../app.js"), "utf8");
    run(source);
    run(`supabaseClient=client;currentUser=user;currentMode="cloud";loadCloudData=loadProfile=async()=>{};renderAll=showMainApp=showAuthGate=updateAuthUI=showToast=()=>{}`);
    return {run,user,client,store,entries,reads,writes,prompts,rows,queries};
}

// Original test cases from the existing test file
test("login and restoration entry does not inspect or transfer guest data",async()=>{const f=fixture();await f.run("setCloudUser(user)");assert.deepEqual([f.reads,f.writes,f.prompts,f.queries],[[],[],[],[]]);});
test("cancellation names the destination and has no side effects",async()=>{const f=fixture({accept:false});await f.run("handleExplicitGuestImport()");assert.equal(f.prompts.length,1);assert.ok(f.prompts[0].includes(f.user.email));assert.deepEqual([f.writes,f.queries],[[],[]]);});
test("confirmed transfer targets only the named account and persists the source ID",async()=>{
    const f=fixture(); await f.run("handleExplicitGuestImport()");
    assert.equal(f.prompts.length,1); assert.ok(f.prompts[0].includes(f.user.email));
    assert.deepEqual(f.queries,['import_guest_tasks']); assert.equal(f.rows.length,1); assert.equal(f.rows[0].text,'Example task');
    const stored = JSON.parse(f.store.get('todo-tasks'));
    assert.equal(stored[0].externalId,f.rows[0].external_id); assert.equal(stored[0].id,'g1');
    assert.equal(f.store.get('todo-categories'),f.entries[0][1]);
});
for(const id of [null,"fixture-B"]) test(`no transfer with missing or different session: ${id}`,async()=>{const f=fixture({sessionId:id});await f.run("handleExplicitGuestImport()");assert.deepEqual([f.prompts,f.queries,f.writes],[[],[],[]]);});
test("only one import for two simultaneous clicks",async()=>{const f=fixture();await Promise.all([f.run("handleExplicitGuestImport()"),f.run("handleExplicitGuestImport()")]);assert.equal(f.prompts.length,1);assert.equal(f.rows.length,1);});
test("account change before confirmation aborts",async()=>{const f=fixture();const op=f.run("handleExplicitGuestImport()");f.run(`currentUser={id:"fixture-B"}`);await op;assert.deepEqual([f.prompts,f.queries,f.writes],[[],[],[]]);});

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

for (const fail of [false, true]) {
    test(`guest import leaves legacy key untouched on ${fail ? "failure" : "success"}`, async () => {
        const f = fixture();
        if (fail) f.client.rpc = async () => ({error:new Error("fixture")});
        await f.run("handleExplicitGuestImport()");
        for (const [k, v] of f.entries.filter(([key]) => key !== "todo-tasks")) assert.equal(f.store.get(k), v);
        assert.equal([...f.reads, ...f.writes].some(k => String(k) === "undefined"), false);
        assert.equal(f.store.has("guestImportCount_fixture-A"), false);
        assert.equal(f.rows.length, fail ? 0 : 1);
    });
}
