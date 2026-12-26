const {test,assert,fixture} = require('./frontend-fixture.cjs');
const {randomUUID} = require('node:crypto');

function boot({confirm=()=>true, rpc}={}) {
    const data = new Map([['todo-tasks', JSON.stringify([{id:'legacy', text:'Guest', category:'Inbox'}])]]);
    const calls = [], notes = [];
    const localStorage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v)};
    const client = {
        auth:{getSession:async()=>({data:{session:{user:{id:'owner',email:'demo@example.invalid'}}}})},
        from() { assert.fail('No legacy table writes or reads are allowed'); },
        async rpc(name,args) { calls.push({name,args}); return rpc ? rpc(name,args,data) : {data:true}; }
    };
    const {run} = fixture({localStorage,client,confirm,notes,crypto:{randomUUID},navigator:{locks:{request:async (_,cb)=>cb()}}});
    run(`supabaseClient=client; currentUser={id:'owner'}; currentMode='cloud';
        categories=['Inbox','Other']; categoryMap=new Map([['Inbox','cat'],['Other','other']]);
        tasks=[{id:'one',category:'Inbox'},{id:'two',category:'Other'}]; currentCategory='Inbox';
        renderAll=()=>{}; loadCloudData=async()=>true; showToast=m=>notes.push(m);`);
    return {run,data,calls,notes,localStorage};
}

test('C02: the first RPC sees a persisted ID; retry after failed response reuses it', async()=>{
    let accepted;
    const f=boot({rpc(_name,args,storage){
        const id=args.p_tasks[0].external_id;
        assert.equal(JSON.parse(storage.get('todo-tasks'))[0].externalId,id);
        if (!accepted) { accepted=id; throw Error('response lost'); }
        assert.equal(id,accepted); return {data:true};
    }});
    await f.run('handleExplicitGuestImport()'); await f.run('handleExplicitGuestImport()');
    assert.equal(f.calls.length,2);
    assert.equal(f.calls[0].name,'import_guest_tasks');
    assert.equal(f.calls[0].args.p_tasks[0].external_id,f.calls[1].args.p_tasks[0].external_id);
    assert.equal(f.notes.at(-1),f.run("t('guestImportSuccess')"));
});

test('C02: same text with distinct source identities, and storage failure is fail-closed',async()=>{
    const f=boot();f.data.set('todo-tasks',JSON.stringify([{id:'one',text:'Same',category:'Inbox'},{id:'two',text:'Same',category:'Inbox'}]));
    const save=f.localStorage.setItem; f.localStorage.setItem=()=>{throw Error('quota')};
    await f.run('handleExplicitGuestImport()');assert.equal(f.calls.length,0);
    f.localStorage.setItem=save;await f.run('handleExplicitGuestImport()');
    assert.equal(f.calls.length,1);const rows=f.calls[0].args.p_tasks;
    assert.equal(rows.length,2);assert.notEqual(rows[0].external_id,rows[1].external_id);
    assert.equal(f.calls[0].args.p_recipient_id,'owner');
});

test('C06: cancellation sends no RPC and does not mutate UI',async()=>{
    let prompt;const f=boot({confirm:(msg)=>{prompt=msg;return false;}});
    await f.run("deleteCategory('Inbox')");assert.ok(prompt.includes('Inbox'));assert.equal(f.calls.length,0);
    assert.equal(f.run('tasks.length'),2);
});

test('C06: one confirmed RPC removes only the chosen category and tasks',async()=>{
    const f=boot(); await f.run("deleteCategory('Inbox')");
    assert.equal(f.calls.length,1);assert.equal(f.calls[0].name,'delete_owned_category');
    assert.deepEqual({...f.calls[0].args},{p_category_id:'cat',p_recipient_id:'owner'});
    assert.equal(f.run('categories.join()'),'Other');assert.equal(f.run('tasks[0].id'),'two');assert.equal(f.run('tasks.length'),1);
});

test('C02/C06: pre-migration and unconfirmed deletion never fall back to unsafe writes',async()=>{
    const f=boot({rpc:()=>({error:{code:'PGRST202'}})});
    await f.run('handleExplicitGuestImport()');await f.run("deleteCategory('Inbox')");
    assert.deepEqual(f.calls.map(x=>x.name),['import_guest_tasks','delete_owned_category']);
    assert.equal(f.run('tasks.length'),2);
    assert.deepEqual(f.notes,[f.run("t('cloudMigrationRequired')"),f.run("t('cloudMigrationRequired')")]);
    const no=boot({rpc:()=>({data:false})});await no.run("deleteCategory('Inbox')");
    assert.equal(no.run('tasks.length'),2);assert.equal(no.run('categories.length'),2);
});


test('C02: a guest category without tasks is imported without changing local storage', async () => {
    let prompt;
    const f = boot({confirm:message=>{prompt=message;return true;}});
    f.data.set('todo-tasks','[]');
    const stored = JSON.stringify(['Empty', 'Empty', 'Archive']);
    f.data.set('todo-categories',stored);
    await f.run('handleExplicitGuestImport()');
    assert.equal(f.calls.length,1);
    assert.equal(f.calls[0].name,'import_guest_tasks');
    assert.match(prompt,/catégories.*demo@example\.invalid/);
    assert.equal(f.calls[0].args.p_tasks.length,0);
    assert.deepEqual(Array.from(f.calls[0].args.p_empty_categories),['Empty','Archive']);
    assert.equal(f.data.get('todo-categories'),stored);
    assert.equal(f.data.get('todo-tasks'),'[]');
});

test('C02: categories containing tasks are sent through the task part of the same RPC', async () => {
    const f = boot();
    f.data.set('todo-categories',JSON.stringify(['Inbox','Empty']));
    await f.run('handleExplicitGuestImport()');
    assert.equal(f.calls.length,1);
    assert.equal(f.calls[0].args.p_tasks[0].category,'Inbox');
    assert.deepEqual(Array.from(f.calls[0].args.p_empty_categories),['Empty']);
});
