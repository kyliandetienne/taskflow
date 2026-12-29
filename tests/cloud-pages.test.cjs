const {test,assert,fixture}=require('./frontend-fixture.cjs');
test('pagination : serveur plafonné sous la taille demandée ; curseur stable et dernier appel vide',async()=>{
 const cursors=[]; const client={from(){let after=0;return {select(){return this},eq(k,id){assert.equal(id,'A');return this},order(k){assert.equal(k,'id');return this},limit(){return this},gt(k,id){after=id;return this},then(ok){cursors.push(after);ok({data:[1,2,3].filter(x=>x>after).slice(0,1).map(id=>({id}))})}}}};
 const {run}=fixture({client});run('supabaseClient=client');const rows=await run("readCloudPages('tasks','id','A',()=>true)");assert.deepEqual(Array.from(rows,r=>r.id),[1,2,3]);assert.deepEqual(cursors,[0,1,2,3]);
});
