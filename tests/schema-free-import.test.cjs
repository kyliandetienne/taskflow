const {test,assert,fixture}=require('./frontend-fixture.cjs');
const {webcrypto}=require('node:crypto');

function boot({accept=true}={}) {
    const guest = {id:'one',category:'Inbox',text:'Example',priority:'A',completed:true,tags:['work'],dueDate:'2035-10-09',dueTime:'08:15'};
    const entries=[['todo-tasks',JSON.stringify([guest,{...guest,id:'two'}])],['todo-categories','["Inbox","Empty"]']];
    const store=new Map(entries), cloud={categories:[],tasks:[]}, prompts=[], notices=[], inserts=[];
    let session={id:'owner',email:'owner@example.invalid'}, mode;
    const denied={code:'42501'}, conflict={code:'23505'};
    const client={auth:{getSession:async()=>({data:{session:{user:session}}})},from(table){
        let row;const filters={};return {insert(value){row=value;return this},select(){return this},eq(k,v){filters[k]=v;return this},async single(){
            if(!row) return {data:cloud[table].find(v=>Object.entries(filters).every(([k,value])=>v[k]===value))??null};
            inserts.push({table,row});
            if(row.user_id!==session.id || mode==='denied')return {error:denied};
            if(cloud[table].some(v=>table==='tasks'?v.id===row.id:v.user_id===row.user_id && v.name===row.name))return {error:conflict};
            const created={...row,id:row.id??'category-'+cloud.categories.length};cloud[table].push(created);
            if(table==='tasks' && mode==='lost'){mode=undefined;throw Error('response lost after commit');}
            return {data:{id:created.id}};
        }};
    }};
    const f=fixture({client,cloud,notices,crypto:webcrypto,TextEncoder,localStorage:{getItem:k=>store.get(k)??null,setItem(){assert.fail('local store mutated')}},confirm:message=>{prompts.push(message);return accept;}});
    f.run(`supabaseClient=client; currentUser={id:'owner'}; currentMode='cloud'; renderAll=()=>{}; showToast=m=>notices.push(m);
        loadCloudData=async()=>{categoryMap=new Map(cloud.categories.filter(c=>c.user_id===currentUser.id).map(c=>[c.name,c.id]));
            tasks=cloud.tasks.filter(t=>t.user_id===currentUser.id);return true}`);
    return {...f,cloud,store,entries,prompts,inserts,notices,setMode:m=>mode=m,setSession:u=>session=u};
}

const transfer=f=>f.run('handleExplicitGuestImport()');
test('consent names the recipient; refusal and changed session write nothing',async()=>{
    const f=boot({accept:false});await transfer(f);assert.match(f.prompts[0],/owner@example\.invalid/);assert.equal(f.inserts.length,0);
    f.setSession({id:'other'});await transfer(f);assert.equal(f.prompts.length,1);assert.equal(f.inserts.length,0);
});
test('a committed write with lost response is retried without overwriting or conflating identical tasks',async()=>{
    const f=boot();f.setMode('lost');await transfer(f);assert.equal(f.cloud.tasks.length,1);
    assert.equal(f.notices.at(-1),f.run("t('guestImportRetry')"));
    f.cloud.tasks[0].text='Cloud edit';await transfer(f);assert.equal(f.cloud.tasks.length,2);
    assert.deepEqual(f.cloud.categories.map(c=>c.name),['Inbox','Empty']);
    assert.deepEqual(f.cloud.tasks.map(t=>t.text),['Cloud edit','Example']);
    const row=f.cloud.tasks[1];assert.match(row.id,/^[a-f0-9-]{14}8[a-f0-9]{3}-[89ab][a-f0-9-]+$/);
    assert.deepEqual([row.priority,row.completed,Array.from(row.tags),row.due_date,row.due_time],['A',true,['work'],'2035-10-09','08:15']);
    assert.notEqual(row.id,f.cloud.tasks[0].id);assert.deepEqual([...f.store],f.entries);
    assert.equal(f.notices.at(-1),f.run("t('guestImportVerified')"));
});
test('ids are stable across contexts and scoped to the destination',async()=>{
    const a=boot(), b=boot();const id=(f,owner)=>f.run(`guestImportTaskId('${owner}','one')`);
    assert.equal(await id(a,'owner'),await id(b,'owner'));assert.notEqual(await id(a,'owner'),await id(a,'other'));
});
test('denied write, foreign UUID collision and failed reload never announce success',async()=>{
    const f=boot();f.setMode('denied');await transfer(f);assert.equal(f.cloud.tasks.length,0);
    assert.equal(f.notices.at(-1),f.run("t('guestImportRetry')"));
    f.setMode(undefined); const id=await f.run("guestImportTaskId('owner','one')");f.cloud.tasks.push({id,user_id:'other',text:'Untouched'});
    await transfer(f);assert.equal(f.cloud.tasks.length,1);assert.equal(f.cloud.tasks[0].text,'Untouched');
    assert.equal(f.notices.at(-1),f.run("t('guestImportRetry')"));
    const g=boot();g.run('loadCloudData=async()=>false');await transfer(g);assert.equal(g.cloud.tasks.length,2);
    assert.equal(g.notices.at(-1),g.run("t('guestImportRetry')"));
});
test('a known legacy import is not repeated; invalid IDs fail before any insert',async()=>{
    const f=boot();f.store.set('guestImportCount_owner','2');await transfer(f);assert.equal(f.inserts.length,0);
    assert.equal(f.notices.at(-1),f.run("t('guestLegacyImportBlocked')"));
    const g=boot();g.store.set('todo-tasks','[{"text":"Unidentified","category":"Inbox"}]');await transfer(g);
    assert.equal(g.inserts.length,0);assert.equal(g.notices.at(-1),g.run("t('guestImportRetry')"));
});
