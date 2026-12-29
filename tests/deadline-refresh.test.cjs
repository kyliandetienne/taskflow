const {test,assert,fixture}=require('./frontend-fixture.cjs');

test('deadline refresh updates statistics and filtered tasks with no cloud request',()=>{
    let now=new Date(2028,3,15,9,59,40).getTime();
    class Clock extends Date {
        constructor(...args){super(...(args.length?args:[now]));}
        static now(){return now;}
    }
    const f=fixture({Date:Clock});
    f.run(`currentCategory='QA'; filterDueDate='overdue'; currentMode='cloud'; currentUser={id:'a'};
        supabaseClient={from(){throw Error('unexpected fetch')},rpc(){throw Error('unexpected RPC')}};
        tasks=[{id:'x',category:'QA',dueDate:'2028-04-15',dueTime:'10:00',completed:false,priority:'B'}];
        for(const key of ['progressFill','priorityABar','priorityBBar','priorityCBar'])dashboardElements[key].style={};
        let renders=0, visibles;
        renderTasks=()=>{renders++;visibles=getVisibleTasks().length;renderedDeadlineState=getDeadlineRenderState()};
        refreshDeadlineView();`);
    assert.equal(f.run('dashboardElements.overdue.textContent'),0);
    assert.equal(f.run('visibles'),0);
    now+=30000;f.run('refreshDeadlineView()');
    assert.equal(f.run('dashboardElements.overdue.textContent'),1);
    assert.equal(f.run('visibles'),1);
    f.run('refreshDeadlineView()');assert.equal(f.run('renders'),2);
});
