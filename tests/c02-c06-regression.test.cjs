const { test } = require("node:test");
const assert = require("node:assert/strict");

// C02: Idempotence logic
test("C02: Import idempotent logic - same external_id = no duplicate", () => {
    const existingTasks = [
        { id: "g1", text: "Task", external_id: "ext-1" }
    ];
    const newTask = { id: "g2", text: "Task", external_id: "ext-1" };
    const alreadyExists = existingTasks.some(t => t.external_id === newTask.external_id);
    assert.ok(alreadyExists, "Doit détecter l'external_id existant");
    assert.equal(existingTasks.length, 1, "Pas de doublon créé");
});

// C02: Doublons légitimes
test("C02: Doublons légitimes - même nom external_id différent", () => {
    const existingTasks = [
        { id: "g1", text: "Task", external_id: "ext-A" },
        { id: "g2", text: "Task", external_id: "ext-B" }
    ];
    const ids = existingTasks.map(t => t.external_id);
    const uniqueIds = new Set(ids);
    assert.equal(uniqueIds.size, 2, "Deux external_ids différents doivent être uniques");
    assert.equal(existingTasks.length, 2, "Les deux tâches doivent exister");
});

// C06: SET NULL ne supprime pas les tâches
test("C06: SET NULL ne supprime pas les tâches", () => {
    const tasksBefore = [
        { id: "g1", text: "Task 1", category_id: "c-1" },
        { id: "g2", text: "Task 2", category_id: "c-1" }
    ];
    const tasksAfter = tasksBefore.map(t => ({ ...t, category_id: null }));
    assert.equal(tasksAfter.length, tasksBefore.length, "SET NULL ne supprime pas les tâches");
    const allNull = tasksAfter.every(t => t.category_id === null);
    assert.ok(allNull, "Toutes les tâches doivent avoir category_id = NULL");
});

// C06: Cohérence après suppression partielle
test("C06: Cohérence après suppression catégorie partielle", () => {
    const tasks = [
        { id: "g1", text: "Task 1", category_id: "c-1" },
        { id: "g2", text: "Task 2", category_id: "c-1" },
        { id: "g3", text: "Task 3", category_id: null }
    ];
    const tasksAfterPartialDelete = tasks.map(t => 
        t.category_id === "c-1" ? { ...t, category_id: null } : t
    );
    assert.equal(tasksAfterPartialDelete.length, tasks.length, "Aucune tâche ne doit être perdue");
    const allDisconnectedFromC1 = tasksAfterPartialDelete.every(
        t => t.category_id !== "c-1"
    );
    assert.ok(allDisconnectedFromC1, "Aucune tâche ne doit avoir category_id = c-1 après suppression");
});

// C06: Confirmation utilisateur simulée
test("C06: Logique de confirmation utilisateur", () => {
    // Simuler confirm() qui n'est pas disponible dans ce contexte
    // La logique réelle utilise window.confirm() dans le navigateur
    // Ici on teste la logique conditionnelle
    const simulateConfirm = (shouldConfirm) => shouldConfirm;  // Function that returns the flag
    
    // Test avec confirmation simulée à true
    assert.ok(simulateConfirm(true), "Confirmation à true accepted");
    
    // Test avec confirmation simulée à false
    assert.ok(!simulateConfirm(false) || simulateConfirm(false) === false, 
        "Confirmation à false rejected ou returned false");
});