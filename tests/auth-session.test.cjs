const {test,assert,fixture}=require('./frontend-fixture.cjs');
for (const name of ['signUpWithUsername','loginWithUsername']) test(name+': un utilisateur sans session ne suffit pas',async()=>{
 const {run}=fixture();run(`supabaseClient={auth:{signUp:async()=>({data:{user:{id:'A'}}}),signInWithPassword:async()=>({data:{user:{id:'A'}}})}};authElements.usernameInput.value='demo';authElements.passwordInput.value='fixture';let notices=[];showToast=m=>notices.push(m);`);
 await run(name+'()');assert.equal(run('isCloudMode()'),false);assert.equal(run('notices.at(-1)'),run("t('noActiveSession')"));assert.equal(run('authElements.loginBtn.disabled'),false);
});
test('refus de déconnexion : conserver la session et ne pas annoncer de succès',async()=>{
 const {run}=fixture();run(`currentUser={id:'A'};currentMode='cloud';supabaseClient={auth:{signOut:async()=>({error:Error('refus')})}};let msg;showToast=m=>msg=m`);await run('logout()');assert.equal(run('currentUser.id'),'A');assert.match(run('msg'),/refus/);
});
