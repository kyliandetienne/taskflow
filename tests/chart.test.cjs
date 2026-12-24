const {test,assert,fixture}=require('./frontend-fixture.cjs');
test('largeur des barres : effectif nul, série vide, petit effectif positif',()=>{const {run}=fixture();assert.equal(run('getBarWidth(0,3)'),0);assert.equal(run('getBarWidth(0,0)'),0);assert.equal(run('getBarWidth(1,100)'),8);assert.equal(run('getBarWidth(2,4)'),50)});
