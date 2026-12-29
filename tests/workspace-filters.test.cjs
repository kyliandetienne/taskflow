const {test, assert, fixture} = require('./frontend-fixture.cjs');

function workspace(extra = {}) {
    const store = new Map([['todo-categories','["Guest"]'],
        ['todo-tasks','[{"id":"g","text":"Guest task","category":"Guest"}]']]);
    const writes = [];
    const f = fixture({window:{}, localStorage:{getItem:key=>store.get(key) ?? null,
        setItem(key,value){writes.push(key);store.set(key,value);}}, ...extra});
    f.run(`renderAll=showMainApp=showAuthGate=updateAuthUI=showToast=()=>{};`);
    return {...f,store,writes};
}

test('new category clears stale filters and displays both saved tasks', async () => {
    const f = workspace();
    f.run(`currentCategory='Guest'; categories=['Guest']; filterDueDate='week';
        filterPriority='A'; filterTag='hidden'; currentFilter='completed';`);
    for (const id of ['searchTextInput','priorityFilter','tagFilter','dueDateFilter']) f.document.getElementById(id).value = 'stale';
    f.document.getElementById('newCategoryInput').value='New';
    await f.run('addCategory()');
    for (const text of ['One','Two']) {
        f.document.getElementById('taskInput').value=text;
        f.document.getElementById('prioritySelect').value='B';
        await f.run('addTask()');
    }
    assert.deepEqual(Array.from(f.run('getVisibleTasks().map(task=>task.text).sort()')), ['One','Two']);
    for (const id of ['searchTextInput','priorityFilter','tagFilter','dueDateFilter']) assert.equal(f.document.getElementById(id).value,'');
});

test('late cloud task creation after logout never writes into the local guest workspace', async () => {
    let resolve;
    const response = new Promise(done=>{resolve=done});
    const f = workspace({response});
    const original = [...f.store];
    f.run(`currentMode='cloud'; currentUser={id:'A'}; currentCategory='Cloud'; categoryMap=new Map([['Cloud','c']]);
        supabaseClient={auth:{signOut:async()=>({error:null})},from(){return {insert(){return this},select(){return this},single(){return response}}}};`);
    f.document.getElementById('taskInput').value='Cloud task';f.document.getElementById('prioritySelect').value='B';
    const pending=f.run('addTask()');await f.run('logout()');resolve({data:{id:'cloud-row'},error:null});await pending;
    assert.deepEqual(f.writes,[]);assert.deepEqual([...f.store],original);
    assert.deepEqual(Array.from(f.run('tasks.map(t=>t.id)')),['g']);
});

test('guest data is not used by a new cloud workspace even before the cloud read completes', async () => {
    let resolve;const response=new Promise(done=>{resolve=done});const f=workspace({response});const original=[...f.store];
    f.run(`loadLocalData();currentCategory='Guest';supabaseClient={};loadProfile=()=>response;loadCloudData=async()=>false;`);
    const pending=f.run("setCloudUser({id:'A'})");
    assert.equal(f.run('tasks.length'),0);assert.equal(f.run('currentCategory'),null);
    resolve();await pending;assert.deepEqual(f.writes,[]);assert.deepEqual([...f.store],original);
});

test('date-only deadline today is valid; no deadline remains valid', () => {
    class Clock extends Date { constructor(...s){super(...(s.length?s:[2028,3,15,12]));} static now(){return new Clock().getTime();} }
    const {run}=fixture({Date:Clock});
    assert.equal(run("validateDueDateTime('2028-04-15','').valid"),true);
    assert.equal(run("validateDueDateTime('2028-04-15','11:00').valid"),false);
    assert.equal(run("validateDueDateTime('','').valid"),true);
});
