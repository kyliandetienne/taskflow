const {test,assert,fixture} = require('./frontend-fixture.cjs');

function workspace(extra={}) {
    const entries = [['todo-categories','["Guest"]'],['todo-tasks','[{"id":"g","text":"Guest task","category":"Guest"}]']];
    const storage = new Map(entries);
    const f = fixture({window:{}, localStorage:{getItem:k=>storage.get(k) ?? null,setItem:(k,v)=>storage.set(k,v)}, ...extra});
    f.run(`renderAll=showMainApp=showAuthGate=updateAuthUI=showToast=()=>{};`);
    return {...f,storage,entries};
}

for (const outcome of ['session','denied','confirmation']) test(`signup ${outcome} preserves the guest workspace without import`, async () => {
    const timers = [], prompts = [];
    const f = workspace({outcome,confirm:message=>{prompts.push(message);return false;},setTimeout:callback=>timers.push(callback)});
    f.run(`let callback, reads=0, writes=0;
        supabaseClient={auth:{onAuthStateChange(fn){callback=fn},
            signUp:async()=>{const user={id:'A',email:'demo@example.invalid'}; if(outcome==='denied')return {error:Error('denied')};
                if(outcome==='confirmation')return {data:{user,session:null}};
                const session={user}; await callback('SIGNED_IN',session);return {data:{user,session}};},
            getSession:async()=>({data:{session:isCloudMode()?{user:currentUser}:null}}),
            signOut:async()=>({error:null})},
            from(){writes++;throw Error('Unexpected table access')},rpc(){writes++;throw Error('Unexpected RPC')}};
        loadProfile=async()=>{reads++};loadCloudData=async()=>true;
        authElements.usernameInput.value='guest_test';authElements.passwordInput.value='fixture-only';`);
    await f.run('initializeAuth()');
    await f.run('signUpWithUsername()');
    for (const callback of timers) callback();
    assert.deepEqual([...f.storage],f.entries);
    assert.equal(f.run('reads'),outcome==='session'?1:0);
    assert.equal(prompts.length,outcome==='session'?1:0);
    if(outcome==='session') assert.match(prompts[0],/demo@example\.invalid/);
    assert.equal(f.run('writes'),0);
    assert.equal(f.run('isCloudMode()'),outcome==='session');
    if(outcome==='session') { assert.equal(f.run('tasks.length'),0); await f.run('logout()'); }
    f.run('useGuestMode()');
    assert.deepEqual(Array.from(f.run('tasks.map(row=>row.id)')),['g']);
    assert.deepEqual([...f.storage],f.entries);
});

test('late cloud edit cannot replace a guest task or be persisted on the next guest save', async () => {
    let resolve;const response = new Promise(done=>{resolve=done}); const f=workspace({response});
    f.run(`currentMode='cloud';currentUser={id:'A'};taskWaitingEdit='cloud';
        tasks=[{id:'cloud',category:'Cloud',text:'Original'}]; closeEditTaskModal=()=>{};
        supabaseClient={auth:{signOut:async()=>({error:null})},from(){return {update(){return this},eq(){return this},select(){return response}}}};`);
    f.document.getElementById('editTaskText').value='Cloud edit';
    f.document.getElementById('editTaskPriority').value='B';
    const pending=f.run('updateTaskFromEditForm()');await f.run('logout()');resolve({data:[{id:'cloud'}],error:null});await pending;
    assert.deepEqual(Array.from(f.run('tasks.map(row=>row.id)')),['g']);
    f.run('saveLocalData()');
    assert.deepEqual(JSON.parse(f.storage.get('todo-tasks')).map(row=>row.id),['g']);
});
