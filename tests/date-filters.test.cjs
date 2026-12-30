'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../app.js'), 'utf8');

// L'horloge seule est figée : le calcul des bornes et le filtrage sont ceux de l'application.
function visible(now, period, dates) {
    class Clock extends Date {
        constructor(...args) { super(...(args.length ? args : [now])); }
        static now() { return new Date(now).getTime(); }
    }
    const document = { addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return {value: ''}; } };
    const ctx = vm.createContext({Date: Clock, document, period, dates});
    vm.runInContext(source, ctx);
    const result = vm.runInContext(`currentCategory='QA'; filterDueDate=period;
        tasks=dates.map(dueDate => ({category:'QA', dueDate}));
        tasks.push({category:'Autre',dueDate:dates[1]});
        getVisibleTasks().map(task=>task.dueDate)`, ctx);
    return Array.from(result);
}

test('Semaine locale lundi–dimanche : deux années, dimanche et changement d’heure', () => {
    const dates=['2024-12-29','2024-12-30','2025-01-05','2025-01-06','',null];
    for (const now of ['2024-12-30T00:05:00','2025-01-01T12:00:00','2025-01-05T23:55:00']) {
        assert.deepEqual(visible(now,'week',dates), ['2024-12-30','2025-01-05']);
    }
    assert.deepEqual(visible('2025-03-30T23:30:00','week',['2025-03-23','2025-03-24','2025-03-30','2025-03-31','']), ['2025-03-24','2025-03-30']);
});

test('Mois local : février bissextile, passage décembre/janvier ; sans échéance seulement sans filtre', () => {
    assert.deepEqual(visible('2024-02-29T23:55:00','month',['2024-01-31','2024-02-01','2024-02-29','2024-03-01','',null]), ['2024-02-01','2024-02-29']);
    assert.deepEqual(visible('2025-01-01T00:05:00','month',['2024-12-31','2025-01-01','2025-01-31','2025-02-01','']), ['2025-01-01','2025-01-31']);
    assert.deepEqual(visible('2024-12-31T23:55:00','month',['2024-11-30','2024-12-01','2024-12-31','2025-01-01']), ['2024-12-01','2024-12-31']);
    assert.deepEqual(visible('2025-01-01T00:05:00','',['','2024-12-31']), ['','2024-12-31']);
});
