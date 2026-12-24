const {test,assert,fixture}=require('./frontend-fixture.cjs');
test('suspension, pause précise, reprise, échéance notifiée une fois et reset',()=>{
 let now=1000,cb;const {run}=fixture({Date:{now:()=>now},setInterval:f=>(cb=f,1),clearInterval(){}});run(`let done=0;showToast=()=>done++;startPomodoro()`);now+=65250;cb();assert.equal(run('timerSeconds'),1435);run('pausePomodoro()');now+=100000;run('startPomodoro()');now+=750;cb();assert.equal(run('timerSeconds'),1434);now+=2000000;cb();cb();assert.equal(run('done'),1);assert.equal(run('timerSeconds'),1500);assert.equal(run('timerEnd'),null);run('startPomodoro();resetPomodoro()');assert.equal(run('timerSeconds'),1500);
});
