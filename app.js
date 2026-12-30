const translations = {
    fr: {
        appLabel: 'Productivité', title: 'TaskFlow', subtitle: 'Organisez vos tâches avec catégories, priorités, tags, échéances et Pomodoro.', themeButton: 'Thème', languageLabel: 'Langue', save: 'Enregistrer', accountExistsPleaseLogin: 'Compte existant : veuillez vous connecter.', accountCreatedEmailVerify: 'Compte créé. Veuillez vérifier votre email : {email}.', uncompletedSignupError: 'Échec de création de compte : message inconnu.',
        dashboardKicker: 'Vue globale', dashboardTitle: 'Dashboard', totalTasks: 'Total', activeTasks: 'Actives', completedTasks: 'Terminées', overdue: 'En retard', dueToday: "Aujourd'hui", progressTitle: 'Progression', priorityTitle: 'Répartition des priorités',
        categoryKicker: 'Organisation', categoryTitle: 'Catégories', addCategory: 'Ajouter', newCategoryPlaceholder: 'Nom de la catégorie...', create: 'Créer', cancel: 'Annuler', currentCategory: 'Catégorie actuelle', selectCategory: 'Sélectionnez une catégorie',
        taskKicker: 'Liste de travail', inputTitle: 'Nouvelle tâche', taskPlaceholder: 'Ajouter une nouvelle tâche...', dueDateLabel: 'Échéance', tagsPlaceholder: 'Tags : urgent, maison, école, travail, projet...', priorityMedium: 'Priorité B - Moyenne', priorityHigh: 'Priorité A - Haute', priorityLow: 'Priorité C - Basse', addTask: 'Ajouter',
        all: 'Toutes', active: 'Actives', completed: 'Terminées', emptyNoCategory: 'Créez ou sélectionnez une catégorie pour commencer.', emptyNoTasks: 'Aucune tâche dans cette vue.', clearCompleted: 'Supprimer les terminées', deleteAll: 'Tout supprimer', deleteCategory: 'Supprimer la catégorie',
        alertsKicker: 'Rappels', alertsTitle: 'Notifications', alertsHelp: "Les alertes fonctionnent quand l'application est ouverte dans le navigateur.", enableAlerts: 'Activer les alertes', alertsEnabled: 'Alertes activées', alertsDenied: 'Les notifications sont bloquées par le navigateur.', alertsUnavailable: 'Les notifications ne sont pas disponibles sur ce navigateur.',
        pomodoroKicker: 'Concentration', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Travaillez 25 minutes sur une tâche puis prenez une pause.', start: 'Démarrer', pause: 'Pause', reset: 'Reset', pomodoroFinished: 'Pomodoro terminé. Prenez une pause !',
        priorityModalTitle: 'Changer la priorité', priorityModalText: 'Cette tâche est en priorité B. Voulez-vous la rendre plus ou moins importante ?', moreImportant: 'Plus important → A', lessImportant: 'Moins important → C', close: 'Fermer',
        changePriority: 'Changer', deleteTask: 'Supprimer', created: 'Créée le', due: 'Échéance', noDueDate: 'Sans échéance', today: "Aujourd'hui", overdueLabel: 'En retard', tomorrow: 'Demain', tags: 'Tags', categoryEmpty: 'Aucune catégorie encore.',
        categoryExists: 'Cette catégorie existe déjà.', enterCategory: 'Veuillez entrer un nom de catégorie.', selectCategoryAlert: 'Veuillez sélectionner une catégorie.', enterTask: 'Veuillez entrer une tâche.', deleteCategoryConfirm: 'Supprimer la catégorie "{name}" et toutes ses tâches ?', deleteCompletedConfirm: 'Supprimer toutes les tâches terminées de cette catégorie ?', deleteAllConfirm: 'Supprimer toutes les tâches de cette catégorie ?', noCompletedTasks: 'Aucune tâche terminée à supprimer.', noTasksToDelete: 'Aucune tâche à supprimer.',
        taskAdded: 'Tâche ajoutée', taskDeleted: 'Tâche supprimée', priorityUpdated: 'Priorité mise à jour', progressText: '{done} sur {total} tâches terminées.', noProgress: 'Aucune tâche pour le moment.', categoryStats: '{active} active(s) • {completed} terminée(s)', notificationTitle: 'TaskFlow', notificationDueToday: 'Tâche à faire aujourd’hui : {task}', notificationOverdue: 'Tâche en retard : {task}'
    },
    en: {
        appLabel: 'Productivity', title: 'TaskFlow', subtitle: 'Organize your tasks with categories, priorities, tags, deadlines and Pomodoro.', themeButton: 'Theme', languageLabel: 'Language', save: 'Save', accountExistsPleaseLogin: 'Account exists: please log in.', accountCreatedEmailVerify: 'Account created. Please check your email: {email}.', uncompletedSignupError: 'Sign-up failed: unknown error.',
        dashboardKicker: 'Overview', dashboardTitle: 'Dashboard', totalTasks: 'Total', activeTasks: 'Active', completedTasks: 'Completed', overdue: 'Overdue', dueToday: 'Today', progressTitle: 'Progress', priorityTitle: 'Priority breakdown',
        categoryKicker: 'Organization', categoryTitle: 'Categories', addCategory: 'Add', newCategoryPlaceholder: 'Category name...', create: 'Create', cancel: 'Cancel', currentCategory: 'Current category', selectCategory: 'Select a category',
        taskKicker: 'Work list', inputTitle: 'New task', taskPlaceholder: 'Add a new task...', dueDateLabel: 'Due date', tagsPlaceholder: 'Tags: urgent, home, school, work, project...', priorityMedium: 'Priority B - Medium', priorityHigh: 'Priority A - High', priorityLow: 'Priority C - Low', addTask: 'Add',
        all: 'All', active: 'Active', completed: 'Completed', emptyNoCategory: 'Create or select a category to start.', emptyNoTasks: 'No tasks in this view.', clearCompleted: 'Clear completed', deleteAll: 'Delete all', deleteCategory: 'Delete category',
        alertsKicker: 'Reminders', alertsTitle: 'Notifications', alertsHelp: 'Alerts work when the app is open in the browser.', enableAlerts: 'Enable alerts', alertsEnabled: 'Alerts enabled', alertsDenied: 'Notifications are blocked by the browser.', alertsUnavailable: 'Notifications are not available on this browser.',
        pomodoroKicker: 'Focus', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Work for 25 minutes on a task, then take a break.', start: 'Start', pause: 'Pause', reset: 'Reset', pomodoroFinished: 'Pomodoro finished. Take a break!',
        priorityModalTitle: 'Change priority', priorityModalText: 'This task is priority B. Do you want to make it more or less important?', moreImportant: 'More important → A', lessImportant: 'Less important → C', close: 'Close',
        changePriority: 'Change', deleteTask: 'Delete', created: 'Created on', due: 'Due', noDueDate: 'No due date', today: 'Today', overdueLabel: 'Overdue', tomorrow: 'Tomorrow', tags: 'Tags', categoryEmpty: 'No category yet.',
        categoryExists: 'This category already exists.', enterCategory: 'Please enter a category name.', selectCategoryAlert: 'Please select a category.', enterTask: 'Please enter a task.', deleteCategoryConfirm: 'Delete category "{name}" and all its tasks?', deleteCompletedConfirm: 'Delete all completed tasks in this category?', deleteAllConfirm: 'Delete all tasks in this category?', noCompletedTasks: 'No completed task to delete.', noTasksToDelete: 'No task to delete.',
        taskAdded: 'Task added', taskDeleted: 'Task deleted', priorityUpdated: 'Priority updated', progressText: '{done} of {total} tasks completed.', noProgress: 'No tasks yet.', categoryStats: '{active} active • {completed} completed', notificationTitle: 'TaskFlow', notificationDueToday: 'Task due today: {task}', notificationOverdue: 'Overdue task: {task}'
    },
    it: {
        appLabel: 'Produttività', title: 'TaskFlow', subtitle: 'Organizza le attività con categorie, priorità, tag, scadenze e Pomodoro.', themeButton: 'Tema', languageLabel: 'Lingua', save: 'Salva', accountExistsPleaseLogin: 'Account esistente: effettua il login.', accountCreatedEmailVerify: 'Account creato. Controlla la tua email: {email}.', uncompletedSignupError: 'Errore nella creazione dell\'account: errore sconosciuto.',
        dashboardKicker: 'Panoramica', dashboardTitle: 'Dashboard', totalTasks: 'Totale', activeTasks: 'Attive', completedTasks: 'Completate', overdue: 'In ritardo', dueToday: 'Oggi', progressTitle: 'Progresso', priorityTitle: 'Distribuzione priorità',
        categoryKicker: 'Organizzazione', categoryTitle: 'Categorie', addCategory: 'Aggiungi', newCategoryPlaceholder: 'Nome categoria...', create: 'Crea', cancel: 'Annulla', currentCategory: 'Categoria attuale', selectCategory: 'Seleziona una categoria',
        taskKicker: 'Lista lavoro', inputTitle: 'Nuova attività', taskPlaceholder: 'Aggiungi una nuova attività...', dueDateLabel: 'Scadenza', tagsPlaceholder: 'Tag: urgente, casa, scuola, lavoro, progetto...', priorityMedium: 'Priorità B - Media', priorityHigh: 'Priorità A - Alta', priorityLow: 'Priorità C - Bassa', addTask: 'Aggiungi',
        all: 'Tutte', active: 'Attive', completed: 'Completate', emptyNoCategory: 'Crea o seleziona una categoria per iniziare.', emptyNoTasks: 'Nessuna attività in questa vista.', clearCompleted: 'Elimina completate', deleteAll: 'Elimina tutto', deleteCategory: 'Elimina categoria',
        alertsKicker: 'Promemoria', alertsTitle: 'Notifiche', alertsHelp: "Gli avvisi funzionano quando l'app è aperta nel browser.", enableAlerts: 'Attiva avvisi', alertsEnabled: 'Avvisi attivati', alertsDenied: 'Le notifiche sono bloccate dal browser.', alertsUnavailable: 'Le notifiche non sono disponibili su questo browser.',
        pomodoroKicker: 'Concentrazione', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Lavora 25 minuti su un’attività, poi fai una pausa.', start: 'Avvia', pause: 'Pausa', reset: 'Reset', pomodoroFinished: 'Pomodoro finito. Fai una pausa!',
        priorityModalTitle: 'Cambia priorità', priorityModalText: 'Questa attività è in priorità B. Vuoi renderla più o meno importante?', moreImportant: 'Più importante → A', lessImportant: 'Meno importante → C', close: 'Chiudi',
        changePriority: 'Cambia', deleteTask: 'Elimina', created: 'Creata il', due: 'Scadenza', noDueDate: 'Senza scadenza', today: 'Oggi', overdueLabel: 'In ritardo', tomorrow: 'Domani', tags: 'Tag', categoryEmpty: 'Nessuna categoria ancora.',
        categoryExists: 'Questa categoria esiste già.', enterCategory: 'Inserisci un nome categoria.', selectCategoryAlert: 'Seleziona una categoria.', enterTask: 'Inserisci un’attività.', deleteCategoryConfirm: 'Eliminare la categoria "{name}" e tutte le sue attività?', deleteCompletedConfirm: 'Eliminare tutte le attività completate di questa categoria?', deleteAllConfirm: 'Eliminare tutte le attività di questa categoria?', noCompletedTasks: 'Nessuna attività completata da eliminare.', noTasksToDelete: 'Nessuna attività da eliminare.',
        taskAdded: 'Attività aggiunta', taskDeleted: 'Attività eliminata', priorityUpdated: 'Priorità aggiornata', progressText: '{done} su {total} attività completate.', noProgress: 'Nessuna attività per ora.', categoryStats: '{active} attive • {completed} completate', notificationTitle: 'TaskFlow', notificationDueToday: 'Attività da fare oggi: {task}', notificationOverdue: 'Attività in ritardo: {task}'
    },
    de: {
        appLabel: 'Produktivität', title: 'TaskFlow', subtitle: 'Organisiere Aufgaben mit Kategorien, Prioritäten, Tags, Fristen und Pomodoro.', themeButton: 'Design', languageLabel: 'Sprache', save: 'Speichern', accountExistsPleaseLogin: 'Account existiert: bitte anmelden.', accountCreatedEmailVerify: 'Account erstellt. Bitte prüfe deine E-Mail: {email}.', uncompletedSignupError: 'Die Registrierung konnte nicht abgeschlossen werden.',
        dashboardKicker: 'Übersicht', dashboardTitle: 'Dashboard', totalTasks: 'Gesamt', activeTasks: 'Aktiv', completedTasks: 'Erledigt', overdue: 'Überfällig', dueToday: 'Heute', progressTitle: 'Fortschritt', priorityTitle: 'Prioritätenverteilung',
        categoryKicker: 'Organisation', categoryTitle: 'Kategorien', addCategory: 'Hinzufügen', newCategoryPlaceholder: 'Kategoriename...', create: 'Erstellen', cancel: 'Abbrechen', currentCategory: 'Aktuelle Kategorie', selectCategory: 'Kategorie auswählen',
        taskKicker: 'Arbeitsliste', inputTitle: 'Neue Aufgabe', taskPlaceholder: 'Neue Aufgabe hinzufügen...', dueDateLabel: 'Fällig am', tagsPlaceholder: 'Tags: dringend, zuhause, schule, arbeit, projekt...', priorityMedium: 'Priorität B - Mittel', priorityHigh: 'Priorität A - Hoch', priorityLow: 'Priorität C - Niedrig', addTask: 'Hinzufügen',
        all: 'Alle', active: 'Aktiv', completed: 'Erledigt', emptyNoCategory: 'Erstelle oder wähle eine Kategorie aus.', emptyNoTasks: 'Keine Aufgaben in dieser Ansicht.', clearCompleted: 'Erledigte löschen', deleteAll: 'Alle löschen', deleteCategory: 'Kategorie löschen',
        alertsKicker: 'Erinnerungen', alertsTitle: 'Benachrichtigungen', alertsHelp: 'Benachrichtigungen funktionieren, wenn die App im Browser geöffnet ist.', enableAlerts: 'Benachrichtigungen aktivieren', alertsEnabled: 'Benachrichtigungen aktiviert', alertsDenied: 'Benachrichtigungen sind vom Browser blockiert.', alertsUnavailable: 'Benachrichtigungen sind in diesem Browser nicht verfügbar.',
        pomodoroKicker: 'Fokus', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Arbeite 25 Minuten an einer Aufgabe und mache dann eine Pause.', start: 'Start', pause: 'Pause', reset: 'Reset', pomodoroFinished: 'Pomodoro beendet. Mach eine Pause!',
        priorityModalTitle: 'Priorität ändern', priorityModalText: 'Diese Aufgabe hat Priorität B. Soll sie wichtiger oder weniger wichtig werden?', moreImportant: 'Wichtiger → A', lessImportant: 'Weniger wichtig → C', close: 'Schließen',
        changePriority: 'Ändern', deleteTask: 'Löschen', created: 'Erstellt am', due: 'Fällig', noDueDate: 'Keine Frist', today: 'Heute', overdueLabel: 'Überfällig', tomorrow: 'Morgen', tags: 'Tags', categoryEmpty: 'Noch keine Kategorie.',
        categoryExists: 'Diese Kategorie existiert bereits.', enterCategory: 'Bitte gib einen Kategorienamen ein.', selectCategoryAlert: 'Bitte wähle eine Kategorie aus.', enterTask: 'Bitte gib eine Aufgabe ein.', deleteCategoryConfirm: 'Kategorie "{name}" und alle Aufgaben löschen?', deleteCompletedConfirm: 'Alle erledigten Aufgaben dieser Kategorie löschen?', deleteAllConfirm: 'Alle Aufgaben dieser Kategorie löschen?', noCompletedTasks: 'Keine erledigte Aufgabe zum Löschen.', noTasksToDelete: 'Keine Aufgabe zum Löschen.',
        taskAdded: 'Aufgabe hinzugefügt', taskDeleted: 'Aufgabe gelöscht', priorityUpdated: 'Priorität aktualisiert', progressText: '{done} von {total} Aufgaben erledigt.', noProgress: 'Noch keine Aufgaben.', categoryStats: '{active} aktiv • {completed} erledigt', notificationTitle: 'TaskFlow', notificationDueToday: 'Aufgabe heute fällig: {task}', notificationOverdue: 'Überfällige Aufgabe: {task}'
    },
    es: {
        appLabel: 'Productividad', title: 'TaskFlow', subtitle: 'Organiza tus tareas con categorías, prioridades, etiquetas, fechas límite y Pomodoro.', themeButton: 'Tema', languageLabel: 'Idioma', save: 'Guardar', accountExistsPleaseLogin: 'Cuenta existente: inicia sesión.', accountCreatedEmailVerify: 'Cuenta creada. Revisa tu correo electrónico: {email}.', uncompletedSignupError: 'Error al crear la cuenta: error desconocido.',
        dashboardKicker: 'Vista general', dashboardTitle: 'Dashboard', totalTasks: 'Total', activeTasks: 'Activas', completedTasks: 'Completadas', overdue: 'Atrasadas', dueToday: 'Hoy', progressTitle: 'Progreso', priorityTitle: 'Distribución de prioridades',
        categoryKicker: 'Organización', categoryTitle: 'Categorías', addCategory: 'Añadir', newCategoryPlaceholder: 'Nombre de categoría...', create: 'Crear', cancel: 'Cancelar', currentCategory: 'Categoría actual', selectCategory: 'Selecciona una categoría',
        taskKicker: 'Lista de trabajo', inputTitle: 'Nueva tarea', taskPlaceholder: 'Añadir una nueva tarea...', dueDateLabel: 'Fecha límite', tagsPlaceholder: 'Etiquetas: urgente, casa, escuela, trabajo, proyecto...', priorityMedium: 'Prioridad B - Media', priorityHigh: 'Prioridad A - Alta', priorityLow: 'Prioridad C - Baja', addTask: 'Añadir',
        all: 'Todas', active: 'Activas', completed: 'Completadas', emptyNoCategory: 'Crea o selecciona una categoría para empezar.', emptyNoTasks: 'No hay tareas en esta vista.', clearCompleted: 'Eliminar completadas', deleteAll: 'Eliminar todo', deleteCategory: 'Eliminar categoría',
        alertsKicker: 'Recordatorios', alertsTitle: 'Notificaciones', alertsHelp: 'Las alertas funcionan cuando la app está abierta en el navegador.', enableAlerts: 'Activar alertas', alertsEnabled: 'Alertas activadas', alertsDenied: 'Las notificaciones están bloqueadas por el navegador.', alertsUnavailable: 'Las notificaciones no están disponibles en este navegador.',
        pomodoroKicker: 'Concentración', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Trabaja 25 minutos en una tarea y luego descansa.', start: 'Iniciar', pause: 'Pausa', reset: 'Reset', pomodoroFinished: 'Pomodoro terminado. ¡Toma un descanso!',
        priorityModalTitle: 'Cambiar prioridad', priorityModalText: 'Esta tarea tiene prioridad B. ¿Quieres hacerla más o menos importante?', moreImportant: 'Más importante → A', lessImportant: 'Menos importante → C', close: 'Cerrar',
        changePriority: 'Cambiar', deleteTask: 'Eliminar', created: 'Creada el', due: 'Límite', noDueDate: 'Sin fecha límite', today: 'Hoy', overdueLabel: 'Atrasada', tomorrow: 'Mañana', tags: 'Etiquetas', categoryEmpty: 'Todavía no hay categorías.',
        categoryExists: 'Esta categoría ya existe.', enterCategory: 'Introduce un nombre de categoría.', selectCategoryAlert: 'Selecciona una categoría.', enterTask: 'Introduce una tarea.', deleteCategoryConfirm: '¿Eliminar la categoría "{name}" y todas sus tareas?', deleteCompletedConfirm: '¿Eliminar todas las tareas completadas de esta categoría?', deleteAllConfirm: '¿Eliminar todas las tareas de esta categoría?', noCompletedTasks: 'No hay tareas completadas para eliminar.', noTasksToDelete: 'No hay tareas para eliminar.',
        taskAdded: 'Tarea añadida', taskDeleted: 'Tarea eliminada', priorityUpdated: 'Prioridad actualizada', progressText: '{done} de {total} tareas completadas.', noProgress: 'Todavía no hay tareas.', categoryStats: '{active} activas • {completed} completadas', notificationTitle: 'TaskFlow', notificationDueToday: 'Tarea para hoy: {task}', notificationOverdue: 'Tarea atrasada: {task}'
    },
    pt: {
        appLabel: 'Produtividade', title: 'TaskFlow', subtitle: 'Organize tarefas com categorias, prioridades, tags, prazos e Pomodoro.', themeButton: 'Tema', languageLabel: 'Idioma', save: 'Salvar', accountExistsPleaseLogin: 'Conta existente: faça login.', accountCreatedEmailVerify: 'Conta criada. Confira seu email: {email}.', uncompletedSignupError: 'Falha ao criar conta: erro desconhecido.',
        dashboardKicker: 'Visão geral', dashboardTitle: 'Dashboard', totalTasks: 'Total', activeTasks: 'Ativas', completedTasks: 'Concluídas', overdue: 'Atrasadas', dueToday: 'Hoje', progressTitle: 'Progresso', priorityTitle: 'Distribuição de prioridades',
        categoryKicker: 'Organização', categoryTitle: 'Categorias', addCategory: 'Adicionar', newCategoryPlaceholder: 'Nome da categoria...', create: 'Criar', cancel: 'Cancelar', currentCategory: 'Categoria atual', selectCategory: 'Selecione uma categoria',
        taskKicker: 'Lista de trabalho', inputTitle: 'Nova tarefa', taskPlaceholder: 'Adicionar uma nova tarefa...', dueDateLabel: 'Prazo', tagsPlaceholder: 'Tags: urgente, casa, escola, trabalho, projeto...', priorityMedium: 'Prioridade B - Média', priorityHigh: 'Prioridade A - Alta', priorityLow: 'Prioridade C - Baixa', addTask: 'Adicionar',
        all: 'Todas', active: 'Ativas', completed: 'Concluídas', emptyNoCategory: 'Crie ou selecione uma categoria para começar.', emptyNoTasks: 'Nenhuma tarefa nesta vista.', clearCompleted: 'Excluir concluídas', deleteAll: 'Excluir tudo', deleteCategory: 'Excluir categoria',
        alertsKicker: 'Lembretes', alertsTitle: 'Notificações', alertsHelp: 'Os alertas funcionam quando o app está aberto no navegador.', enableAlerts: 'Ativar alertas', alertsEnabled: 'Alertas ativados', alertsDenied: 'As notificações estão bloqueadas pelo navegador.', alertsUnavailable: 'As notificações não estão disponíveis neste navegador.',
        pomodoroKicker: 'Foco', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Trabalhe 25 minutos numa tarefa e depois faça uma pausa.', start: 'Iniciar', pause: 'Pausa', reset: 'Reset', pomodoroFinished: 'Pomodoro terminado. Faça uma pausa!',
        priorityModalTitle: 'Alterar prioridade', priorityModalText: 'Esta tarefa está em prioridade B. Quer torná-la mais ou menos importante?', moreImportant: 'Mais importante → A', lessImportant: 'Menos importante → C', close: 'Fechar',
        changePriority: 'Alterar', deleteTask: 'Excluir', created: 'Criada em', due: 'Prazo', noDueDate: 'Sem prazo', today: 'Hoje', overdueLabel: 'Atrasada', tomorrow: 'Amanhã', tags: 'Tags', categoryEmpty: 'Ainda não há categorias.',
        categoryExists: 'Esta categoria já existe.', enterCategory: 'Digite um nome de categoria.', selectCategoryAlert: 'Selecione uma categoria.', enterTask: 'Digite uma tarefa.', deleteCategoryConfirm: 'Excluir a categoria "{name}" e todas as suas tarefas?', deleteCompletedConfirm: 'Excluir todas as tarefas concluídas desta categoria?', deleteAllConfirm: 'Excluir todas as tarefas desta categoria?', noCompletedTasks: 'Nenhuma tarefa concluída para excluir.', noTasksToDelete: 'Nenhuma tarefa para excluir.',
        taskAdded: 'Tarefa adicionada', taskDeleted: 'Tarefa excluída', priorityUpdated: 'Prioridade atualizada', progressText: '{done} de {total} tarefas concluídas.', noProgress: 'Ainda não há tarefas.', categoryStats: '{active} ativas • {completed} concluídas', notificationTitle: 'TaskFlow', notificationDueToday: 'Tarefa para hoje: {task}', notificationOverdue: 'Tarefa atrasada: {task}'
    },
    pl: {
        appLabel: 'Produktywność', title: 'TaskFlow', subtitle: 'Organizuj zadania z kategoriami, priorytetami, tagami, terminami i Pomodoro.', themeButton: 'Motyw', languageLabel: 'Język', save: 'Zapisz', accountExistsPleaseLogin: 'Konto już istnieje. Zaloguj się.', accountCreatedEmailVerify: 'Konto utworzone. Sprawdź swoją pocztę: {email}.', uncompletedSignupError: 'Błąd tworzenia konta: nieznany błąd.',
        dashboardKicker: 'Przegląd', dashboardTitle: 'Dashboard', totalTasks: 'Razem', activeTasks: 'Aktywne', completedTasks: 'Ukończone', overdue: 'Po terminie', dueToday: 'Dzisiaj', progressTitle: 'Postęp', priorityTitle: 'Podział priorytetów',
        categoryKicker: 'Organizacja', categoryTitle: 'Kategorie', addCategory: 'Dodaj', newCategoryPlaceholder: 'Nazwa kategorii...', create: 'Utwórz', cancel: 'Anuluj', currentCategory: 'Aktualna kategoria', selectCategory: 'Wybierz kategorię',
        taskKicker: 'Lista pracy', inputTitle: 'Nowe zadanie', taskPlaceholder: 'Dodaj nowe zadanie...', dueDateLabel: 'Termin', tagsPlaceholder: 'Tagi: pilne, dom, szkoła, praca, projekt...', priorityMedium: 'Priorytet B - Średni', priorityHigh: 'Priorytet A - Wysoki', priorityLow: 'Priorytet C - Niski', addTask: 'Dodaj',
        all: 'Wszystkie', active: 'Aktywne', completed: 'Ukończone', emptyNoCategory: 'Utwórz lub wybierz kategorię, aby zacząć.', emptyNoTasks: 'Brak zadań w tym widoku.', clearCompleted: 'Usuń ukończone', deleteAll: 'Usuń wszystko', deleteCategory: 'Usuń kategorię',
        alertsKicker: 'Przypomnienia', alertsTitle: 'Powiadomienia', alertsHelp: 'Alerty działają, gdy aplikacja jest otwarta w przeglądarce.', enableAlerts: 'Włącz alerty', alertsEnabled: 'Alerty włączone', alertsDenied: 'Powiadomienia są zablokowane przez przeglądarkę.', alertsUnavailable: 'Powiadomienia nie są dostępne w tej przeglądarce.',
        pomodoroKicker: 'Skupienie', pomodoroTitle: 'Pomodoro', pomodoroHelp: 'Pracuj 25 minut nad zadaniem, potem zrób przerwę.', start: 'Start', pause: 'Pauza', reset: 'Reset', pomodoroFinished: 'Pomodoro zakończone. Zrób przerwę!',
        priorityModalTitle: 'Zmień priorytet', priorityModalText: 'To zadanie ma priorytet B. Chcesz zrobić je ważniejszym czy mniej ważnym?', moreImportant: 'Ważniejsze → A', lessImportant: 'Mniej ważne → C', close: 'Zamknij',
        changePriority: 'Zmień', deleteTask: 'Usuń', created: 'Utworzono', due: 'Termin', noDueDate: 'Bez terminu', today: 'Dzisiaj', overdueLabel: 'Po terminie', tomorrow: 'Jutro', tags: 'Tagi', categoryEmpty: 'Nie ma jeszcze kategorii.',
        categoryExists: 'Ta kategoria już istnieje.', enterCategory: 'Wpisz nazwę kategorii.', selectCategoryAlert: 'Wybierz kategorię.', enterTask: 'Wpisz zadanie.', deleteCategoryConfirm: 'Usunąć kategorię "{name}" i wszystkie jej zadania?', deleteCompletedConfirm: 'Usunąć wszystkie ukończone zadania w tej kategorii?', deleteAllConfirm: 'Usunąć wszystkie zadania w tej kategorii?', noCompletedTasks: 'Brak ukończonych zadań do usunięcia.', noTasksToDelete: 'Brak zadań do usunięcia.',
        taskAdded: 'Zadanie dodane', taskDeleted: 'Zadanie usunięte', priorityUpdated: 'Priorytet zaktualizowany', progressText: 'Ukończono {done} z {total} zadań.', noProgress: 'Brak zadań.', categoryStats: '{active} aktywne • {completed} ukończone', notificationTitle: 'TaskFlow', notificationDueToday: 'Zadanie na dziś: {task}', notificationOverdue: 'Zadanie po terminie: {task}'
    }
};

Object.assign(translations.fr, {
    accountKicker: 'Compte', authTitle: 'Connexion cloud ou mode invité', guestModeText: 'Vous utilisez le mode invité. Les tâches restent dans ce navigateur.', guestMode: 'Invité', cloudMode: 'Cloud', usernameLabel: 'Utilisateur', usernamePlaceholder: 'exemple: jean', passwordLabel: 'Mot de passe', passwordPlaceholder: 'Mot de passe', login: 'Se connecter', signup: 'Créer un compte', continueGuest: 'Continuer en invité', logout: 'Se déconnecter', importGuest: 'Importer les tâches invitées', welcome: 'Bienvenue, {username}', cloudModeText: 'Connecté en mode cloud avec Supabase.', accountCreated: 'Compte créé et connecté.', loginSuccess: 'Connexion réussie.', logoutSuccess: 'Déconnexion réussie.', guestReady: 'Mode invité activé.', invalidUsername: 'Utilisateur invalide : 3 à 24 caractères, lettres, chiffres ou underscore uniquement.', invalidPassword: 'Le mot de passe doit contenir au moins 6 caractères.', authError: 'Erreur de connexion : {message}', cloudLoadError: 'Impossible de charger les données cloud.', cloudSaveError: 'Erreur lors de la sauvegarde cloud.', importDone: 'Tâches invitées importées dans le compte cloud.', importEmpty: 'Aucune tâche invitée à importer.', categorySuggestion: 'Exemples : Personnel / Travail / Projets', dueTimeLabel: 'Heure', noTime: 'Sans heure', dueDateInPast: 'Impossible de créer une tâche avec une échéance passée.', dueTodayNeedsTime: "Pour aujourd'hui, ajoutez une heure future.", dueTimeInPast: "L'heure choisie est déjà passée.", dueAt: 'Échéance', loading: 'Chargement...', deleteAccount: 'Supprimer mon compte', deleteAccountConfirm: 'Voulez-vous vraiment supprimer votre compte ? Cette action supprimera définitivement vos tâches cloud.', deleteAccountSuccess: 'Compte supprimé avec succès.', deleteAccountError: 'Erreur lors de la suppression du compte : {message}', guestImportSuccess: 'Tâches invitées importées automatiquement dans le compte cloud.', guestImportError: 'Erreur lors de l’import automatique : {message}'
,
    editTaskTitle: 'Éditer une tâche', taskLabel: 'Tâche', priorityLabel: 'Priorité', tagsLabel: 'Tags', completedLabel: 'Terminée', searchPlaceholder: 'Rechercher…', filterPriorityLabel: 'Priorité', filterTagLabel: 'Tag', filterDueDateLabel: 'Échéance', tagFilterPlaceholder: 'Filtrer par tag…'
,
    editTask: 'Éditer',

    invalidPriority: 'Priorité invalide',
    taskUpdated: 'Tâche modifiée avec succès',
});
Object.assign(translations.en, {
    accountKicker: 'Account', authTitle: 'Cloud login or guest mode', guestModeText: 'You are using guest mode. Tasks stay in this browser.', guestMode: 'Guest', cloudMode: 'Cloud', usernameLabel: 'Username', usernamePlaceholder: 'example: arthur', passwordLabel: 'Password', passwordPlaceholder: 'Password', login: 'Log in', signup: 'Create account', continueGuest: 'Continue as guest', logout: 'Log out', importGuest: 'Import guest tasks', welcome: 'Welcome, {username}', cloudModeText: 'Connected in cloud mode with Supabase.', accountCreated: 'Account created and connected.', loginSuccess: 'Logged in successfully.', logoutSuccess: 'Logged out successfully.', guestReady: 'Guest mode enabled.', invalidUsername: 'Invalid username: 3 to 24 characters, letters, numbers or underscore only.', invalidPassword: 'Password must contain at least 6 characters.', authError: 'Auth error: {message}', cloudLoadError: 'Unable to load cloud data.', cloudSaveError: 'Cloud save error.', importDone: 'Guest tasks imported into the cloud account.', importEmpty: 'No guest task to import.', categorySuggestion: 'Examples: Personal / Work / Projects', dueTimeLabel: 'Time', noTime: 'No time', dueDateInPast: 'You cannot create a task with a past deadline.', dueTodayNeedsTime: 'For today, add a future time.', dueTimeInPast: 'The selected time has already passed.', dueAt: 'Due', loading: 'Loading...', deleteAccount: 'Delete my account', deleteAccountConfirm: 'Do you really want to delete your account? This will permanently delete your cloud tasks.', deleteAccountSuccess: 'Account deleted successfully.', deleteAccountError: 'Error while deleting account: {message}', guestImportSuccess: 'Guest tasks imported automatically into your cloud account.', guestImportError: 'Automatic import error: {message}'
,
    editTaskTitle: 'Edit Task', taskLabel: 'Task', priorityLabel: 'Priority', tagsLabel: 'Tags', completedLabel: 'Completed', searchPlaceholder: 'Search…', filterPriorityLabel: 'Priority', filterTagLabel: 'Tag', filterDueDateLabel: 'Due Date', tagFilterPlaceholder: 'Filter by tag…'
,
    editTask: 'Edit',

    invalidPriority: 'Invalid priority',
    taskUpdated: 'Task updated successfully',
});
Object.assign(translations.it, {
    accountKicker: 'Account', authTitle: 'Accesso cloud o modalità ospite', guestModeText: 'Stai usando la modalità ospite. Le attività restano in questo browser.', guestMode: 'Ospite', cloudMode: 'Cloud', usernameLabel: 'Utente', usernamePlaceholder: 'esempio: giulia', passwordLabel: 'Password', passwordPlaceholder: 'Password', login: 'Accedi', signup: 'Crea account', continueGuest: 'Continua come ospite', logout: 'Esci', importGuest: 'Importa attività ospite', welcome: 'Benvenuto/a, {username}', cloudModeText: 'Connesso in modalità cloud con Supabase.', accountCreated: 'Account creato e connesso.', loginSuccess: 'Accesso riuscito.', logoutSuccess: 'Disconnessione riuscita.', guestReady: 'Modalità ospite attivata.', invalidUsername: 'Nome utente non valido: 3-24 caratteri, solo lettere, numeri o underscore.', invalidPassword: 'La password deve contenere almeno 6 caratteri.', authError: 'Errore di accesso: {message}', cloudLoadError: 'Impossibile caricare i dati cloud.', cloudSaveError: 'Errore durante il salvataggio cloud.', importDone: 'Attività ospite importate nell’account cloud.', importEmpty: 'Nessuna attività ospite da importare.', categorySuggestion: 'Esempi: Personale / Lavoro / Progetti', dueTimeLabel: 'Ora', noTime: 'Senza ora', dueDateInPast: 'Non puoi creare un’attività con scadenza passata.', dueTodayNeedsTime: 'Per oggi, aggiungi un orario futuro.', dueTimeInPast: 'L’orario scelto è già passato.', dueAt: 'Scadenza', loading: 'Caricamento...', deleteAccount: 'Elimina il mio account', deleteAccountConfirm: 'Vuoi davvero eliminare il tuo account? Questa azione eliminerà definitivamente le attività cloud.', deleteAccountSuccess: 'Account eliminato con successo.', deleteAccountError: 'Errore durante l’eliminazione dell’account: {message}', guestImportSuccess: 'Attività ospite importate automaticamente nell’account cloud.', guestImportError: 'Errore di importazione automatica: {message}'
,
    editTaskTitle: 'Modifica attività', taskLabel: 'Attività', priorityLabel: 'Priorità', tagsLabel: 'Tag', completedLabel: 'Completata', searchPlaceholder: 'Cerca…', filterPriorityLabel: 'Priorità', filterTagLabel: 'Tag', filterDueDateLabel: 'Scadenza', tagFilterPlaceholder: 'Filtra per tag…'
,
    editTask: 'Modifica',

    invalidPriority: 'Priorità non valida',
    taskUpdated: 'Attività modificata con successo',
});
Object.assign(translations.de, {
    accountKicker: 'Konto', authTitle: 'Cloud-Login oder Gastmodus', guestModeText: 'Du nutzt den Gastmodus. Aufgaben bleiben in diesem Browser.', guestMode: 'Gast', cloudMode: 'Cloud', usernameLabel: 'Benutzername', usernamePlaceholder: 'Beispiel: max', passwordLabel: 'Passwort', passwordPlaceholder: 'Passwort', login: 'Anmelden', signup: 'Konto erstellen', continueGuest: 'Als Gast fortfahren', logout: 'Abmelden', importGuest: 'Gastaufgaben importieren', welcome: 'Willkommen, {username}', cloudModeText: 'Verbunden im Cloud-Modus mit Supabase.', accountCreated: 'Konto erstellt und verbunden.', loginSuccess: 'Erfolgreich angemeldet.', logoutSuccess: 'Erfolgreich abgemeldet.', guestReady: 'Gastmodus aktiviert.', invalidUsername: 'Ungültiger Benutzername: 3 bis 24 Zeichen, nur Buchstaben, Zahlen oder Unterstrich.', invalidPassword: 'Das Passwort muss mindestens 6 Zeichen haben.', authError: 'Anmeldefehler: {message}', cloudLoadError: 'Cloud-Daten konnten nicht geladen werden.', cloudSaveError: 'Fehler beim Speichern in der Cloud.', importDone: 'Gastaufgaben wurden in das Cloud-Konto importiert.', importEmpty: 'Keine Gastaufgaben zum Importieren.', categorySuggestion: 'Beispiele: Persönlich / Arbeit / Projekte', dueTimeLabel: 'Uhrzeit', noTime: 'Ohne Uhrzeit', dueDateInPast: 'Du kannst keine Aufgabe mit vergangener Frist erstellen.', dueTodayNeedsTime: 'Für heute bitte eine zukünftige Uhrzeit hinzufügen.', dueTimeInPast: 'Die gewählte Uhrzeit ist bereits vorbei.', dueAt: 'Fällig', loading: 'Laden...', deleteAccount: 'Mein Konto löschen', deleteAccountConfirm: 'Möchtest du dein Konto wirklich löschen? Dadurch werden deine Cloud-Aufgaben dauerhaft gelöscht.', deleteAccountSuccess: 'Konto erfolgreich gelöscht.', deleteAccountError: 'Fehler beim Löschen des Kontos: {message}', guestImportSuccess: 'Gastaufgaben wurden automatisch in das Cloud-Konto importiert.', guestImportError: 'Fehler beim automatischen Import: {message}'
,
    editTaskTitle: 'Aufgabe bearbeiten', taskLabel: 'Aufgabe', priorityLabel: 'Priorität', tagsLabel: 'Tags', completedLabel: 'Erledigt', searchPlaceholder: 'Suchen…', filterPriorityLabel: 'Priorität', filterTagLabel: 'Tag', filterDueDateLabel: 'Fällig', tagFilterPlaceholder: 'Nach Tag filtern…'
,
    editTask: 'Bearbeiten',

    invalidPriority: 'Ungültige Priorität',
    taskUpdated: 'Aufgabe erfolgreich bearbeitet',
});
Object.assign(translations.es, {
    accountKicker: 'Cuenta', authTitle: 'Inicio cloud o modo invitado', guestModeText: 'Usas el modo invitado. Las tareas quedan en este navegador.', guestMode: 'Invitado', cloudMode: 'Cloud', usernameLabel: 'Usuario', usernamePlaceholder: 'ejemplo: lucia', passwordLabel: 'Contraseña', passwordPlaceholder: 'Contraseña', login: 'Iniciar sesión', signup: 'Crear cuenta', continueGuest: 'Continuar como invitado', logout: 'Cerrar sesión', importGuest: 'Importar tareas invitadas', welcome: 'Bienvenido/a, {username}', cloudModeText: 'Conectado en modo cloud con Supabase.', accountCreated: 'Cuenta creada y conectada.', loginSuccess: 'Sesión iniciada.', logoutSuccess: 'Sesión cerrada.', guestReady: 'Modo invitado activado.', invalidUsername: 'Usuario inválido: 3 a 24 caracteres, solo letras, números o guion bajo.', invalidPassword: 'La contraseña debe tener al menos 6 caracteres.', authError: 'Error de autenticación: {message}', cloudLoadError: 'No se pueden cargar los datos cloud.', cloudSaveError: 'Error al guardar en cloud.', importDone: 'Tareas invitadas importadas a la cuenta cloud.', importEmpty: 'No hay tareas invitadas para importar.', categorySuggestion: 'Ejemplos: Personal / Trabajo / Proyectos', dueTimeLabel: 'Hora', noTime: 'Sin hora', dueDateInPast: 'No puedes crear una tarea con fecha pasada.', dueTodayNeedsTime: 'Para hoy, añade una hora futura.', dueTimeInPast: 'La hora elegida ya pasó.', dueAt: 'Vence', loading: 'Cargando...', deleteAccount: 'Eliminar mi cuenta', deleteAccountConfirm: '¿Seguro que quieres eliminar tu cuenta? Esto eliminará definitivamente tus tareas cloud.', deleteAccountSuccess: 'Cuenta eliminada correctamente.', deleteAccountError: 'Error al eliminar la cuenta: {message}', guestImportSuccess: 'Tareas invitadas importadas automáticamente a la cuenta cloud.', guestImportError: 'Error de importación automática: {message}'
,
    editTaskTitle: 'Editar tarea', taskLabel: 'Tarea', priorityLabel: 'Prioridad', tagsLabel: 'Etiquetas', completedLabel: 'Completada', searchPlaceholder: 'Buscar…', filterPriorityLabel: 'Prioridad', filterTagLabel: 'Etiqueta', filterDueDateLabel: 'Vencimiento', tagFilterPlaceholder: 'Filtrar por etiqueta…'
,
    editTask: 'Editar',

    invalidPriority: 'Prioridad inválida',
    taskUpdated: 'Tarea actualizada con éxito',
});
Object.assign(translations.pt, {
    accountKicker: 'Conta', authTitle: 'Login cloud ou modo convidado', guestModeText: 'Você está no modo convidado. As tarefas ficam neste navegador.', guestMode: 'Convidado', cloudMode: 'Cloud', usernameLabel: 'Usuário', usernamePlaceholder: 'exemplo: pedro', passwordLabel: 'Senha', passwordPlaceholder: 'Senha', login: 'Entrar', signup: 'Criar conta', continueGuest: 'Continuar como convidado', logout: 'Sair', importGuest: 'Importar tarefas convidadas', welcome: 'Bem-vindo/a, {username}', cloudModeText: 'Conectado em modo cloud com Supabase.', accountCreated: 'Conta criada e conectada.', loginSuccess: 'Login realizado.', logoutSuccess: 'Sessão encerrada.', guestReady: 'Modo convidado ativado.', invalidUsername: 'Usuário inválido: 3 a 24 caracteres, apenas letras, números ou underscore.', invalidPassword: 'A senha deve ter pelo menos 6 caracteres.', authError: 'Erro de autenticação: {message}', cloudLoadError: 'Não foi possível carregar dados cloud.', cloudSaveError: 'Erro ao salvar no cloud.', importDone: 'Tarefas convidadas importadas para a conta cloud.', importEmpty: 'Nenhuma tarefa convidada para importar.', categorySuggestion: 'Exemplos: Pessoal / Trabalho / Projetos', dueTimeLabel: 'Hora', noTime: 'Sem hora', dueDateInPast: 'Não é possível criar uma tarefa com prazo passado.', dueTodayNeedsTime: 'Para hoje, adicione uma hora futura.', dueTimeInPast: 'A hora escolhida já passou.', dueAt: 'Prazo', loading: 'Carregando...', deleteAccount: 'Excluir minha conta', deleteAccountConfirm: 'Tem certeza de que deseja excluir sua conta? Isso excluirá permanentemente suas tarefas cloud.', deleteAccountSuccess: 'Conta excluída com sucesso.', deleteAccountError: 'Erro ao excluir a conta: {message}', guestImportSuccess: 'Tarefas convidadas importadas automaticamente para a conta cloud.', guestImportError: 'Erro de importação automática: {message}'
,
    editTaskTitle: 'Editar tarefa', taskLabel: 'Tarefa', priorityLabel: 'Prioridade', tagsLabel: 'Tags', completedLabel: 'Concluída', searchPlaceholder: 'Buscar…', filterPriorityLabel: 'Prioridade', filterTagLabel: 'Tag', filterDueDateLabel: 'Prazo', tagFilterPlaceholder: 'Filtrar par tag…'
,
    editTask: 'Editar',

    invalidPriority: 'Prioridade inválida',
    taskUpdated: 'Tarefa atualizada com sucesso',
});
Object.assign(translations.pl, {
    accountKicker: 'Konto', authTitle: 'Logowanie cloud albo tryb gościa', guestModeText: 'Używasz trybu gościa. Zadania zostają w tej przeglądarce.', guestMode: 'Gość', cloudMode: 'Cloud', usernameLabel: 'Użytkownik', usernamePlaceholder: 'przykład: adam', passwordLabel: 'Hasło', passwordPlaceholder: 'Hasło', login: 'Zaloguj', signup: 'Utwórz konto', continueGuest: 'Kontynuuj jako gość', logout: 'Wyloguj', importGuest: 'Importuj zadania gościa', welcome: 'Witaj, {username}', cloudModeText: 'Połączono w trybie cloud z Supabase.', accountCreated: 'Konto utworzone i połączone.', loginSuccess: 'Zalogowano pomyślnie.', logoutSuccess: 'Wylogowano pomyślnie.', guestReady: 'Tryb gościa włączony.', invalidUsername: 'Nieprawidłowy użytkownik: 3-24 znaki, tylko litery, cyfry lub podkreślenie.', invalidPassword: 'Hasło musi mieć co najmniej 6 znaków.', authError: 'Błąd logowania: {message}', cloudLoadError: 'Nie można załadować danych cloud.', cloudSaveError: 'Błąd zapisu w cloud.', importDone: 'Zadania gościa zaimportowane do konta cloud.', importEmpty: 'Brak zadań gościa do importu.', categorySuggestion: 'Przykłady: Osobiste / Praca / Projekty', dueTimeLabel: 'Godzina', noTime: 'Bez godziny', dueDateInPast: 'Nie można utworzyć zadania z minionym terminem.', dueTodayNeedsTime: 'Dla dzisiaj dodaj przyszłą godzinę.', dueTimeInPast: 'Wybrana godzina już minęła.', dueAt: 'Termin', loading: 'Ładowanie...', deleteAccount: 'Usuń moje konto', deleteAccountConfirm: 'Czy na pewno chcesz usunąć konto? To trwale usunie twoje zadania w chmurze.', deleteAccountSuccess: 'Konto usunięte pomyślnie.', deleteAccountError: 'Błąd podczas usuwania konta: {message}', guestImportSuccess: 'Zadania gościa automatycznie zaimportowane do konta cloud.', guestImportError: 'Błąd automatycznego importu: {message}'
,
    editTaskTitle: 'Edytuj zadanie', taskLabel: 'Zadanie', priorityLabel: 'Priorytet', tagsLabel: 'Tagi', completedLabel: 'Ukończone', searchPlaceholder: 'Szukaj…', filterPriorityLabel: 'Priorytet', filterTagLabel: 'Tag', filterDueDateLabel: 'Termin', tagFilterPlaceholder: 'Filtruj po tagu…'
,
    editTask: 'Edytuj',

    invalidPriority: 'Nieprawidłowy priorytet',
    taskUpdated: 'Zadanie zaktualizowane pomyślnie',
});

Object.assign(translations.fr, {"importGuest": "Importer les tâches invitées", "confirmGuestImport": "Copier les tâches invitées de ce navigateur vers le compte {account} ?", "guestImportSuccess": "Import terminé."});
Object.assign(translations.en, {"importGuest": "Import guest tasks", "confirmGuestImport": "Copy guest tasks from this browser to account {account}?", "guestImportSuccess": "Import complete."});
Object.assign(translations.it, {"importGuest": "Importa attività ospite", "confirmGuestImport": "Copiare le attività ospiti nel conto {account}?", "guestImportSuccess": "Importazione completata."});
Object.assign(translations.de, {"importGuest": "Gastaufgaben importieren", "confirmGuestImport": "Gastaufgaben aus diesem Browser in das Konto {account} kopieren?", "guestImportSuccess": "Import abgeschlossen."});
Object.assign(translations.es, {"importGuest": "Importar tareas de invitado", "confirmGuestImport": "¿Copiar las tareas de invitado al perfil {account}?", "guestImportSuccess": "Importación completada."});
Object.assign(translations.pt, {"importGuest": "Importar tarefas de convidado", "confirmGuestImport": "Copiar as tarefas de convidado para a conta {account}?", "guestImportSuccess": "Importação concluída."});
Object.assign(translations.pl, {"importGuest": "Importuj zadania gościa", "confirmGuestImport": "Skopiować zadania gościa z tej przeglądarki na konto {account}?", "guestImportSuccess": "Import zakończony."});

Object.assign(translations.fr, {"allDates": "Toutes les dates", "thisWeek": "Cette semaine", "thisMonth": "Ce mois", "changeTheme": "Changer le thème", "chooseLanguage": "Choisir la langue"});
Object.assign(translations.en, {"allDates": "All dates", "thisWeek": "This week", "thisMonth": "This month", "changeTheme": "Change theme", "chooseLanguage": "Choose language"});
Object.assign(translations.it, {"allDates": "Tutte le date", "thisWeek": "Questa settimana", "thisMonth": "Questo mese", "changeTheme": "Cambia tema", "chooseLanguage": "Scegli la lingua"});
Object.assign(translations.de, {"allDates": "Alle Termine", "thisWeek": "Diese Woche", "thisMonth": "Diesen Monat", "changeTheme": "Design wechseln", "chooseLanguage": "Sprache auswählen"});
Object.assign(translations.es, {"allDates": "Todas las fechas", "thisWeek": "Esta semana", "thisMonth": "Este mes", "changeTheme": "Cambiar el tema", "chooseLanguage": "Elegir el idioma"});
Object.assign(translations.pt, {"allDates": "Todas as datas", "thisWeek": "Esta semana", "thisMonth": "Este mês", "changeTheme": "Alterar o tema", "chooseLanguage": "Escolher o idioma"});
Object.assign(translations.pl, {"allDates": "Wszystkie terminy", "thisWeek": "Ten tydzień", "thisMonth": "Ten miesiąc", "changeTheme": "Zmień motyw", "chooseLanguage": "Wybierz język"});

translations.fr.noActiveSession = "Aucune session ouverte. Si une confirmation est requise, contactez l’administrateur.";
translations.en.noActiveSession = "No active session. If confirmation is required, contact the administrator.";
translations.it.noActiveSession = "Nessuna sessione attiva. Se è necessaria una conferma, contatta l’amministratore.";
translations.de.noActiveSession = "Keine aktive Sitzung. Falls eine Bestätigung nötig ist, kontaktiere die Administration.";
translations.es.noActiveSession = "No hay sesión activa. Si se requiere confirmación, contacta con la administración.";
translations.pt.noActiveSession = "Sem sessão ativa. Se for necessária confirmação, contacte a administração.";
translations.pl.noActiveSession = "Brak aktywnej sesji. Jeśli wymagane jest potwierdzenie, skontaktuj się z administratorem.";

translations.fr.timeNeedsDate = "Choisissez une date avant une heure.";
translations.en.timeNeedsDate = "Choose a date before setting a time.";
translations.it.timeNeedsDate = "Scegli una data prima di impostare un orario.";
translations.de.timeNeedsDate = "Wähle zuerst ein Datum.";
translations.es.timeNeedsDate = "Elige una fecha antes de fijar una hora.";
translations.pt.timeNeedsDate = "Escolha uma data antes de definir a hora.";
translations.pl.timeNeedsDate = "Wybierz datę przed ustawieniem godziny.";

translations.fr.retryLoad = "Réessayer";
translations.en.retryLoad = "Retry";
translations.it.retryLoad = "Riprova";
translations.de.retryLoad = "Erneut versuchen";
translations.es.retryLoad = "Reintentar";
translations.pt.retryLoad = "Tentar novamente";
translations.pl.retryLoad = "Spróbuj ponownie";

translations.fr.cloudMigrationRequired = "Cette opération cloud nécessite une mise à jour du serveur. Vos données sont conservées.";
translations.en.cloudMigrationRequired = "This cloud operation requires a server update. Your data is kept.";
translations.it.cloudMigrationRequired = "Questa operazione cloud richiede un aggiornamento del server. I tuoi dati sono conservati.";
translations.de.cloudMigrationRequired = "Dieser Cloud-Vorgang erfordert ein Server-Update. Deine Daten bleiben erhalten.";
translations.es.cloudMigrationRequired = "Esta operación en la nube requiere actualizar el servidor. Tus datos se conservan.";
translations.pt.cloudMigrationRequired = "Esta operação na nuvem requer uma atualização do servidor. Os seus dados são preservados.";
translations.pl.cloudMigrationRequired = "Ta operacja w chmurze wymaga aktualizacji serwera. Twoje dane pozostają zachowane.";

Object.assign(translations.fr, {"taskFilters": "Filtres des tâches", "taskPriorityLabel": "Priorité de la tâche", "optionalDueDate": "Échéance (facultative)", "allTasksAndReset": "Toutes · réinitialiser les filtres"});
Object.assign(translations.en, {"taskFilters": "Task filters", "taskPriorityLabel": "Task priority", "optionalDueDate": "Due date (optional)", "allTasksAndReset": "All · reset filters"});
Object.assign(translations.it, {"taskFilters": "Filtri attività", "taskPriorityLabel": "Priorità dell’attività", "optionalDueDate": "Scadenza (facoltativa)", "allTasksAndReset": "Tutte · azzera filtri"});
Object.assign(translations.de, {"taskFilters": "Aufgabenfilter", "taskPriorityLabel": "Aufgabenpriorität", "optionalDueDate": "Fälligkeitsdatum (optional)", "allTasksAndReset": "Alle · Filter zurücksetzen"});
Object.assign(translations.es, {"taskFilters": "Filtros de tareas", "taskPriorityLabel": "Prioridad de la tarea", "optionalDueDate": "Fecha límite (opcional)", "allTasksAndReset": "Todas · restablecer filtros"});
Object.assign(translations.pt, {"taskFilters": "Filtros de tarefas", "taskPriorityLabel": "Prioridade da tarefa", "optionalDueDate": "Prazo (opcional)", "allTasksAndReset": "Todas · repor filtros"});
Object.assign(translations.pl, {"taskFilters": "Filtry zadań", "taskPriorityLabel": "Priorytet zadania", "optionalDueDate": "Termin (opcjonalny)", "allTasksAndReset": "Wszystkie · zresetuj filtry"});

Object.assign(translations.fr, {"confirmGuestImport": "Copier les catégories et tâches invitées vers le compte {account} ?", "guestImportVerified": "Import vérifié. Les données invitées sont conservées.", "guestImportRetry": "Import non confirmé ou incomplet. Les données invitées sont conservées ; vous pouvez réessayer.", "guestLegacyImportBlocked": "Un ancien import a été détecté pour ce compte. Aucun transfert effectué pour éviter les doublons."});
Object.assign(translations.en, {"confirmGuestImport": "Copy guest categories and tasks to account {account}?", "guestImportVerified": "Import verified. Guest data is kept.", "guestImportRetry": "Import unconfirmed or incomplete. Guest data is kept; you can retry.", "guestLegacyImportBlocked": "An earlier import was detected for this account. Nothing was copied to avoid duplicates."});
Object.assign(translations.it, {"confirmGuestImport": "Copiare categorie e attività ospiti nel conto {account}?", "guestImportVerified": "Importazione verificata. I dati ospiti sono conservati.", "guestImportRetry": "Importazione non confermata o incompleta. I dati ospiti sono conservati; puoi riprovare.", "guestLegacyImportBlocked": "Rilevata una precedente importazione. Nessun dato copiato per evitare duplicati."});
Object.assign(translations.de, {"confirmGuestImport": "Gastkategorien und -aufgaben in das Konto {account} kopieren?", "guestImportVerified": "Import bestätigt. Gastdaten bleiben erhalten.", "guestImportRetry": "Import unbestätigt oder unvollständig. Gastdaten bleiben erhalten; du kannst es erneut versuchen.", "guestLegacyImportBlocked": "Ein früherer Import wurde erkannt. Um Duplikate zu vermeiden, wurde nichts kopiert."});
Object.assign(translations.es, {"confirmGuestImport": "¿Copiar las categorías y tareas de invitado a la cuenta {account}?", "guestImportVerified": "Importación verificada. Se conservan los datos de invitado.", "guestImportRetry": "Importación sin confirmar o incompleta. Se conservan los datos de invitado; puedes reintentar.", "guestLegacyImportBlocked": "Se detectó una importación anterior. No se copió nada para evitar duplicados."});
Object.assign(translations.pt, {"confirmGuestImport": "Copiar as categorias e tarefas de convidado para a conta {account}?", "guestImportVerified": "Importação verificada. Os dados de convidado foram preservados.", "guestImportRetry": "Importação não confirmada ou incompleta. Os dados foram preservados; pode tentar novamente.", "guestLegacyImportBlocked": "Foi detetada uma importação anterior. Nada foi copiado para evitar duplicados."});
Object.assign(translations.pl, {"confirmGuestImport": "Skopiować kategorie i zadania gościa na konto {account}?", "guestImportVerified": "Import potwierdzony. Dane gościa są zachowane.", "guestImportRetry": "Import niepotwierdzony lub niepełny. Dane gościa są zachowane; możesz ponowić próbę.", "guestLegacyImportBlocked": "Wykryto wcześniejszy import. Nic nie skopiowano, aby uniknąć duplikatów."});

const storageKeys = {
    categories: 'todo-categories',
    tasks: 'todo-tasks',
    language: 'todo-language',
    theme: 'todo-theme',
    notifications: 'todo-notifications-enabled',
    notified: 'todo-notified-keys',
    tagFilter: 'todo-tag-filter'
};

const categoryBtnAdd = document.getElementById('addCategoryBtn');
const newCategoryForm = document.getElementById('newCategoryForm');
const newCategoryInput = document.getElementById('newCategoryInput');
const saveCategoryBtn = document.getElementById('saveCategoryBtn');
const cancelCategoryBtn = document.getElementById('cancelCategoryBtn');
const categoriesList = document.getElementById('categoriesList');
const categoryDropdown = document.getElementById('categoryDropdown');
const categoryStats = document.getElementById('categoryStats');
const categoryStatsTitle = document.getElementById('categoryStatsTitle');
const categoryStatsText = document.getElementById('categoryStatsText');
const inputSection = document.getElementById('inputSection');
const filterSection = document.getElementById('filterSection');
const actionSection = document.getElementById('actionSection');
const taskInput = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDateInput');
const dueTimeInput = document.getElementById('dueTimeInput');
const tagsInput = document.getElementById('tagsInput');
const addBtn = document.getElementById('addBtn');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const emptyStateText = document.getElementById('emptyStateText');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearBtn = document.getElementById('clearBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const deleteCategoryBtn = document.getElementById('deleteCategoryBtn');
const languageSelect = document.getElementById('languageSelect');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const enableNotificationsBtn = document.getElementById('enableNotificationsBtn');
const priorityModal = document.getElementById('priorityModal');
const priorityToA = document.getElementById('priorityToA');
const priorityToC = document.getElementById('priorityToC');
const closePriorityModal = document.getElementById('closePriorityModal');
const toastContainer = document.getElementById('toastContainer');
const startTimerBtn = document.getElementById('startTimerBtn');
const pauseTimerBtn = document.getElementById('pauseTimerBtn');
const resetTimerBtn = document.getElementById('resetTimerBtn');
const timerDisplay = document.getElementById('timerDisplay');

const authElements = {
    card: document.getElementById('authCard'),
    forms: document.getElementById('authForms'),
    userPanel: document.getElementById('userPanel'),
    status: document.getElementById('authStatus'),
    storageBadge: document.getElementById('storageBadge'),
    usernameInput: document.getElementById('usernameInput'),
    passwordInput: document.getElementById('passwordInput'),
    loginBtn: document.getElementById('loginBtn'),
    signupBtn: document.getElementById('signupBtn'),
    guestBtn: document.getElementById('guestBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    deleteAccountBtn: document.getElementById('deleteAccountBtn'),
    welcomeText: document.getElementById('welcomeText')
};

const dashboardElements = {
    total: document.getElementById('totalTasksCount'),
    active: document.getElementById('activeTasksCount'),
    completed: document.getElementById('completedTasksCount'),
    overdue: document.getElementById('overdueTasksCount'),
    today: document.getElementById('todayTasksCount'),
    progressPercent: document.getElementById('progressPercent'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    priorityACount: document.getElementById('priorityACount'),
    priorityBCount: document.getElementById('priorityBCount'),
    priorityCCount: document.getElementById('priorityCCount'),
    priorityABar: document.getElementById('priorityABar'),
    priorityBBar: document.getElementById('priorityBBar'),
    priorityCBar: document.getElementById('priorityCBar')
};

let categories = [];
let tasks = [];
let categoryMap = new Map();
let currentCategory = null;
let currentFilter = 'all';
let currentLanguage = 'fr';
let currentTheme = 'dark';
let taskWaitingPriorityChoice = null;
let notificationsEnabled = false;
let timerSeconds = 25 * 60;
let timerInterval = null;
let timerEnd = null;
let remainingMs = 25 * 60 * 1000;
let supabaseClient = null;
let currentUser = null;
let currentProfile = null;
let currentMode = 'guest';
let authInitialized = false;
let taskWaitingEdit = null;
let filterPriority = '';
let filterTag = '';
let filterDueDate = '';

document.addEventListener('DOMContentLoaded', async () => {
    loadSettings();
    initializeSupabaseClient();
    populateDueTimes();
    translateUI();
    bindEvents();
    updateTimerDisplay();
    await initializeAuth();
    checkDueNotifications();
    setInterval(checkDueNotifications, 60 * 1000);
    setInterval(refreshDeadlineView, 30 * 1000);
});

function initializeSupabaseClient() {
    const config = window.TODO_APP_SUPABASE_CONFIG;
    const libraryAvailable = window.supabase && typeof window.supabase.createClient === 'function';

    if (!config || !config.url || !config.publishableKey || !libraryAvailable) {
        supabaseClient = null;
        return;
    }

    supabaseClient = window.supabase.createClient(config.url, config.publishableKey, {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false
        }
    });
}

async function initializeAuth() {
    authInitialized = true;

    if (!supabaseClient) {
        currentMode = 'guest';
        loadLocalData();
        showAuthGate();
        updateAuthUI();
        renderAll();
        return;
    }

    const { data, error } = await supabaseClient.auth.getSession();
    if (error) console.warn('Session error', error);

    if (data && data.session && data.session.user) {
        await setCloudUser(data.session.user);
    } else {
        currentMode = 'guest';
        loadLocalData();
        showAuthGate();
        updateAuthUI();
        renderAll();
    }

    let authEventVersion = 0;
    supabaseClient.auth.onAuthStateChange((event, session) => {
        if (!authInitialized) return;
        if (event === 'SIGNED_IN' && session?.user?.id) {
            const version = ++authEventVersion;
            const user = session.user;
            // Return before using the SDK again; its Auth event can hold the session lock.
            setTimeout(() => {
                if (version !== authEventVersion || (isCloudMode() && currentUser.id === user.id)) return;
                setCloudUser(user).catch(error => console.warn('Cloud session initialization failed', error));
            }, 0);
        }
        if (event === 'SIGNED_OUT') {
            ++authEventVersion;
            currentUser = null;
            currentProfile = null;
            currentMode = 'guest';
            loadLocalData();
            showAuthGate();
            updateAuthUI();
            renderAll();
        }
    });
}

async function setCloudUser(user) {
    if (!isCloudMode() || currentUser.id !== user.id) {
        // Switch the live view, not the browser's saved guest workspace.
        currentProfile = null;
        categories = [];
        tasks = [];
        categoryMap = new Map();
        selectTaskCategory(null);
    }
    currentUser = user;
    currentMode = 'cloud';
    renderAll();
    await loadProfile();
    if (currentUser !== user) return;
    await loadCloudData();
    if (currentUser !== user) return;
    showMainApp();
    updateAuthUI();
    renderAll();
}

function showMainApp() {
    document.body.classList.remove('auth-gate');
}

function showAuthGate() {
    document.body.classList.add('auth-gate');
}

function bindEvents() {
    document.getElementById('retryCloudBtn').addEventListener('click', async () => { if (await loadCloudData()) renderAll(); });
    categoryBtnAdd.addEventListener('click', () => {
        newCategoryForm.hidden = false;
        newCategoryInput.focus();
    });

    saveCategoryBtn.addEventListener('click', () => addCategory());
    cancelCategoryBtn.addEventListener('click', () => {
        newCategoryForm.hidden = true;
        newCategoryInput.value = '';
    });

    newCategoryInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') addCategory();
    });

    categoryDropdown.addEventListener('change', (event) => {
        selectTaskCategory(event.target.value || null);
        renderAll();
    });

    for (const [dateId, timeId] of [['dueDateInput','dueTimeInput'], ['editTaskDueDate','editTaskDueTime']]) {
        const date = document.getElementById(dateId);
        const time = document.getElementById(timeId);
        date.addEventListener('input', () => {
            if (!date.value) time.value = '';
        });
    }

    addBtn.addEventListener('click', () => addTask());
    taskInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') addTask();
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (btn.dataset.filter === 'all') resetTaskFilters();
            else {
                currentFilter = btn.dataset.filter;
                updateFilterButtons();
            }
            renderTasks();
        });
    });

    // ✅ Nouveaux filtres - Phase 1.2 fonctionnalités avancées
    const searchTextInput = document.getElementById('searchTextInput');
    if (searchTextInput) {
        searchTextInput.addEventListener('input', () => renderTasks());
        // Pas de valeur par défaut pour laisser l'input vide, mais afficher le placeholder traduit si utile
    }

    const priorityFilter = document.getElementById('priorityFilter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', (event) => {
            filterPriority = event.target.value;
            renderTasks();
        });
        priorityFilter.value = filterPriority;
    }

    const tagFilterInput = document.getElementById('tagFilter');
    if (tagFilterInput) {
        tagFilterInput.addEventListener('input', (event) => {
            filterTag = event.target.value;
            renderTasks();
        });

    }

    const dueDateFilter = document.getElementById('dueDateFilter');
    if (dueDateFilter) {
        dueDateFilter.addEventListener('change', (event) => {
            filterDueDate = event.target.value;
            renderTasks();
        });
        dueDateFilter.value = filterDueDate || '';
    }

    clearBtn.addEventListener('click', () => clearCompleted());
    deleteAllBtn.addEventListener('click', () => deleteAll());
    deleteCategoryBtn.addEventListener('click', () => deleteCurrentCategory());

    languageSelect.addEventListener('change', (event) => {
        currentLanguage = event.target.value;
        localStorage.setItem(storageKeys.language, currentLanguage);
        document.documentElement.lang = currentLanguage;
        translateUI();
        updateAuthUI();
        populateDueTimes();
        renderAll();
    });

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(storageKeys.theme, currentTheme);
        applyTheme();
    });

    enableNotificationsBtn.addEventListener('click', enableNotifications);

    const explicitImportBtn = document.getElementById('explicitImportGuestBtn');
    if (explicitImportBtn) {
        explicitImportBtn.addEventListener('click', () => handleExplicitGuestImport());
    }

    priorityToA.addEventListener('click', () => setPriorityFromModal('A'));
    priorityToC.addEventListener('click', () => setPriorityFromModal('C'));
    closePriorityModal.addEventListener('click', closePriorityChoiceModal);
    priorityModal.querySelector('[data-close-modal]').addEventListener('click', closePriorityChoiceModal);

    // ✅ Modal édition tâche - boutons Enregistrer / Annuler (CSP compliant)
    const saveEditBtn = document.getElementById('saveEditBtn');
    if (saveEditBtn) saveEditBtn.addEventListener('click', updateTaskFromEditForm);
    const closeEditModal = document.getElementById('closeEditModal');
    if (closeEditModal) closeEditModal.addEventListener('click', closeEditTaskModal);
    const editTaskModal = document.getElementById('editTaskModal');
    if (editTaskModal) {
        editTaskModal.querySelector('[data-close-modal]')?.addEventListener('click', closeEditTaskModal);
    }

    startTimerBtn.addEventListener('click', startPomodoro);
    pauseTimerBtn.addEventListener('click', pausePomodoro);
    resetTimerBtn.addEventListener('click', resetPomodoro);

    authElements.loginBtn.addEventListener('click', () => loginWithUsername());
    authElements.signupBtn.addEventListener('click', () => signUpWithUsername());
    authElements.guestBtn.addEventListener('click', useGuestMode);
    authElements.logoutBtn.addEventListener('click', logout);
    authElements.deleteAccountBtn.addEventListener('click', deleteAccount);
    authElements.passwordInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') loginWithUsername();
    });
}

function t(key, values = {}) {
    const dictionary = translations[currentLanguage] || translations.fr;
    let text = dictionary[key] || translations.fr[key] || key;
    Object.entries(values).forEach(([name, value]) => {
        text = text.replaceAll(`{${name}}`, String(value));
    });
    return text;
}

function translateUI() {
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });
    languageSelect.value = currentLanguage;
    document.documentElement.lang = currentLanguage;
}

function loadSettings() {
    currentLanguage = localStorage.getItem(storageKeys.language) || 'fr';
    currentTheme = localStorage.getItem(storageKeys.theme) || 'dark';
    notificationsEnabled = localStorage.getItem(storageKeys.notifications) === 'true';
    applyTheme();
}

function applyTheme() {
    document.documentElement.dataset.theme = currentTheme;
    themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
}

function sanitizeUsername(rawValue) {
    return rawValue.trim().toLowerCase();
}

function isValidUsername(username) {
    return /^[a-zA-Z0-9_]{3,24}$/.test(username);
}

function usernameToEmail(username) {
    return `${username}@taskflow.local`;
}

function signUpWithUsername() { return submitCredentials(true); }
function loginWithUsername() { return submitCredentials(false); }

async function submitCredentials(signup) {
    if (!supabaseClient) return showToast(t('cloudLoadError'));
    const username = sanitizeUsername(authElements.usernameInput.value);
    const password = authElements.passwordInput.value;
    if (!isValidUsername(username)) return showToast(t('invalidUsername'));
    if (password.length < 6) return showToast(t('invalidPassword'));
    setAuthLoading(true);
    try {
        const credentials = { email: usernameToEmail(username), password };
        const { data, error } = signup
            ? await supabaseClient.auth.signUp({ ...credentials, options: { data: { username, display_name: username } } })
            : await supabaseClient.auth.signInWithPassword(credentials);
        if (error) throw error;
        authElements.passwordInput.value = '';
        const user = data?.session?.user;
        if (!user?.id || (data.user && data.user.id !== user.id)) {
            showToast(t('noActiveSession'));
            return;
        }
        if (!isCloudMode() || currentUser.id !== user.id) await setCloudUser(user);
        if (currentUser?.id === user.id) {
            showToast(t('loginSuccess'));
            if (signup) await handleExplicitGuestImport({ afterSignup: true });
        }
    } catch (error) {
        showToast(t('authError', {message:error.message}));
    } finally { setAuthLoading(false); }
}

async function logout() {
    try {
        if (supabaseClient) {
            const {error} = await supabaseClient.auth.signOut();
            if (error) throw error;
        }
    } catch (error) {
        showToast(t('authError', {message:error.message}));
        return;
    }

    currentUser = null;
    currentProfile = null;
    currentMode = 'guest';

    loadLocalData();
    showAuthGate();
    updateAuthUI();
    renderAll();
    showToast(t('logoutSuccess'));
}

function useGuestMode() {
    currentMode = 'guest';
    currentUser = null;
    currentProfile = null;
    loadLocalData();
    showMainApp();
    updateAuthUI();
    renderAll();
    showToast(t('guestReady'));
}

function setAuthLoading(isLoading) {
    [authElements.loginBtn, authElements.signupBtn, authElements.guestBtn].forEach((button) => {
        button.disabled = isLoading;
    });
    if (isLoading) showToast(t('loading'));
}

async function loadProfile() {
    if (!isCloudMode()) return;

    const user = currentUser;
    const { data, error } = await supabaseClient
        .from('profiles')
        .select('username, display_name')
        .eq('id', user.id)
        .maybeSingle();
    if (currentUser !== user) return;

    if (error) {
        console.warn('Profile load error', error);
    }

    currentProfile = data || {
        username: currentUser.user_metadata?.username || currentUser.email?.split('@')[0] || 'user',
        display_name: currentUser.user_metadata?.display_name || currentUser.user_metadata?.username || 'user'
    };
}

function updateAuthUI() {
    renderCloudState();
    const connected = isCloudMode();
    authElements.forms.hidden = connected;
    authElements.userPanel.hidden = !connected;
    authElements.storageBadge.classList.toggle('guest', !connected);
    authElements.storageBadge.classList.toggle('cloud', connected);
    authElements.storageBadge.textContent = connected ? t('cloudMode') : t('guestMode');

    if (connected) {
        const username = currentProfile?.display_name || currentProfile?.username || currentUser?.email?.split('@')[0] || 'user';
        authElements.status.textContent = t('cloudModeText');
        authElements.welcomeText.textContent = t('welcome', { username });
    } else {
        authElements.status.textContent = t('guestModeText');
    }
}

function isCloudMode() {
    return currentMode === 'cloud' && Boolean(currentUser) && Boolean(supabaseClient);
}

function loadLocalData() {
    selectTaskCategory(null);
    categoryMap = new Map();
    categories = readJson(storageKeys.categories, []).map(sanitizeText).filter(Boolean).slice(0, 100);
    tasks = readJson(storageKeys.tasks, []).map(normalizeTask);
}

let cloudState = 'idle';
let cloudLoadVersion = 0;
function renderCloudState() {
    const state = isCloudMode() ? cloudState : 'idle';
    const unavailable = state === 'error' || state === 'loading';
    const panel = document.getElementById('cloudStatePanel');
    panel.hidden = !unavailable;
    document.getElementById('cloudStateText').textContent = t(state === 'error' ? 'cloudLoadError' : 'loading');
    document.getElementById('retryCloudBtn').hidden = state !== 'error';
    for (const el of document.querySelectorAll('.dashboard-card, .content-grid')) el.hidden = unavailable;
}
// Pagination par clé déjà utilisée par le client ; ne suppose pas le plafond Data API.
async function readCloudPages(table, columns, owner, live) {
    const rows = [], seen = new Set();
    let cursor = null;
    while (live()) {
        let q = supabaseClient.from(table).select(columns).eq('user_id', owner).order('id', {ascending:true}).limit(200);
        if (cursor !== null) q = q.gt('id', cursor);
        const {data, error} = await q;
        if (!live()) throw Error('Session changed');
        if (error || !Array.isArray(data)) throw error || Error('Invalid page');
        if (!data.length) return rows;
        for (const row of data) {
            if (row.id == null || seen.has(row.id)) throw Error('Invalid page cursor');
            seen.add(row.id); rows.push(row);
        }
        cursor = data[data.length - 1].id;
    }
    throw Error('Session changed');
}

async function loadCloudData() {
    if (!isCloudMode()) return false;
    const user = currentUser, owner = user.id, version = ++cloudLoadVersion;
    const live = () => isCloudMode() && currentUser === user && version === cloudLoadVersion;
    cloudState = 'loading'; renderCloudState();
    try {
        const byCreated = (x,y) => (Date.parse(x.created_at) || 0) - (Date.parse(y.created_at) || 0);
        const categoryRows = await readCloudPages('categories','id, name, created_at',owner,live);
        const taskRows = await readCloudPages('tasks','id, text, priority, completed, tags, due_date, due_time, created_at, category_id',owner,live);
        if (!live()) return false;
        categoryRows.sort(byCreated); taskRows.sort((x,y)=>byCreated(y,x));
        const categoryNameById = new Map((categoryRows || []).map((row) => [row.id, row.name]));
        const nextTasks = (taskRows || []).map((row) => normalizeTask({
            id: row.id,
            text: row.text,
            priority: row.priority,
            completed: row.completed,
            category: categoryNameById.get(row.category_id) || '',
            tags: row.tags || [],
            dueDate: row.due_date || '',
            dueTime: normalizeTimeValue(row.due_time),
            createdAt: row.created_at ? new Date(row.created_at).toLocaleDateString('fr-FR') : new Date().toLocaleDateString('fr-FR')
        })).filter((task) => task.category);
        categoryMap = new Map(categoryRows.map(row => [row.name,row.id]));
        categories = categoryRows.map(row=>row.name); tasks = nextTasks;
        cloudState = 'ready'; return true;
    } catch {
        if (live()) cloudState = 'error';
        return false;
    } finally { if (live()) renderCloudState(); }
}

function saveLocalData() {
    localStorage.setItem(storageKeys.categories, JSON.stringify(categories));
    localStorage.setItem(storageKeys.tasks, JSON.stringify(tasks));
}

function readJson(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    } catch (error) {
        console.error(`Impossible de lire ${key}`, error);
        return fallback;
    }
}

function normalizeTask(task) {
    return {
        id: task.id || createId(),
        text: sanitizeText(task.text || '').slice(0, 160),
        priority: ['A', 'B', 'C'].includes(task.priority) ? task.priority : 'B',
        completed: Boolean(task.completed),
        category: sanitizeText(task.category || '').slice(0, 40),
        createdAt: task.createdAt || new Date().toLocaleDateString('fr-FR'),
        dueDate: task.dueDate || '',
        dueTime: normalizeTimeValue(task.dueTime || task.due_time || ''),
        tags: Array.isArray(task.tags) ? task.tags.map(sanitizeText).filter(Boolean).slice(0, 10) : []
    };
}

function createId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function renderAll() {
    renderCategories();
    updateCategoryDisplay();
    renderTasks();
    updateDashboard();
    updateAuthUI();
}

async function addCategory() {
    const categoryName = sanitizeText(newCategoryInput.value.trim()).slice(0, 40);

    if (!categoryName) {
        showToast(t('enterCategory'));
        return;
    }

    const exists = categories.some((category) => category.toLowerCase() === categoryName.toLowerCase());
    if (exists) {
        showToast(t('categoryExists'));
        return;
    }

    if (isCloudMode()) {
        const user = currentUser;
        const { data, error } = await supabaseClient
            .from('categories')
            .insert({ user_id: user.id, name: categoryName })
            .select('id, name')
            .single();
        if (!isCloudMode() || currentUser !== user) return;

        if (error) {
            showToast(t('cloudSaveError'));
            console.error(error);
            return;
        }

        categoryMap.set(data.name, data.id);
    }

    categories.push(categoryName);
    selectTaskCategory(categoryName);
    newCategoryInput.value = '';
    newCategoryForm.hidden = true;
    if (!isCloudMode()) saveLocalData();
    renderAll();
}

async function deleteCategory(categoryName) {
    // Cloud deletion must remove the category and its tasks atomically, or not at all.
    if (isCloudMode()) return showToast(t('cloudMigrationRequired'));
    if (!confirm(t('deleteCategoryConfirm', { name: categoryName }))) return;

    categories = categories.filter((category) => category !== categoryName);
    tasks = tasks.filter((task) => task.category !== categoryName);
    categoryMap.delete(categoryName);

    if (currentCategory === categoryName) currentCategory = null;
    if (!isCloudMode()) saveLocalData();
    renderAll();
}

function renderCategories() {
    categoriesList.innerHTML = '';

    if (categories.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'muted-text';
        empty.textContent = t('categoryEmpty');
        categoriesList.appendChild(empty);
    }

    const counts = new Map();
    for (const task of tasks) {
        const key = task.category;
        const count = counts.get(key) || {total:0, active:0};
        count.total++;
        if (!task.completed) count.active++;
        counts.set(key, count);
    }
    categories.forEach((category) => {
        const {total, active} = counts.get(category) || {total:0, active:0};

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `category-btn ${currentCategory === category ? 'active' : ''}`;

        const textWrapper = document.createElement('span');
        const categoryName = document.createElement('span');
        categoryName.className = 'category-name';
        categoryName.textContent = category;

        const categoryCount = document.createElement('span');
        categoryCount.className = 'category-count';
        categoryCount.textContent = `${active}/${total}`;

        const deleteIcon = document.createElement('span');
        deleteIcon.className = 'delete-category-icon';
        deleteIcon.textContent = '×';
        deleteIcon.title = t('deleteCategory');

        deleteIcon.addEventListener('click', (event) => {
            event.stopPropagation();
            deleteCategory(category);
        });

        textWrapper.appendChild(categoryName);
        textWrapper.appendChild(categoryCount);
        btn.appendChild(textWrapper);
        btn.appendChild(deleteIcon);

        btn.addEventListener('click', () => {
            selectTaskCategory(category);
            renderAll();
        });

        categoriesList.appendChild(btn);
    });

    categoryDropdown.innerHTML = '';
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = t('selectCategory');
    categoryDropdown.appendChild(defaultOption);

    categories.forEach((category) => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryDropdown.appendChild(option);
    });

    categoryDropdown.value = currentCategory || '';
}

function updateFilterButtons() {
    filterBtns.forEach((btn) => {
        const selected = btn.dataset.filter === currentFilter;
        btn.classList.toggle('active', selected);
        btn.setAttribute('aria-pressed', String(selected));
    });
}

function resetTaskFilters() {
    currentFilter = 'all';
    filterPriority = filterTag = filterDueDate = '';
    for (const id of ['searchTextInput', 'priorityFilter', 'tagFilter', 'dueDateFilter']) {
        const input = document.getElementById(id);
        if (input) input.value = '';
    }
    updateFilterButtons();
}

function selectTaskCategory(category) {
    currentCategory = category;
    resetTaskFilters();
}

function updateCategoryDisplay() {
    const hasCategory = Boolean(currentCategory);
    inputSection.hidden = !hasCategory;
    filterSection.hidden = !hasCategory;
    actionSection.hidden = !hasCategory;
    categoryStats.hidden = !hasCategory;

    if (hasCategory) {
        const categoryTasks = tasks.filter((task) => task.category === currentCategory);
        const completed = categoryTasks.filter((task) => task.completed).length;
        const active = categoryTasks.length - completed;
        categoryStatsTitle.textContent = currentCategory;
        categoryStatsText.textContent = t('categoryStats', { active, completed });
    }
}

async function addTask() {
    if (!currentCategory) {
        showToast(t('selectCategoryAlert'));
        return;
    }

    const taskText = sanitizeText(taskInput.value.trim()).slice(0, 160);
    if (!taskText) {
        showToast(t('enterTask'));
        return;
    }

    const dueDate = dueDateInput.value;
    const dueTime = dueTimeInput.value;
    const dueValidation = validateDueDateTime(dueDate, dueTime);
    if (!dueValidation.valid) {
        showToast(t(dueValidation.messageKey));
        return;
    }

    const task = {
        id: createId(),
        text: taskText,
        priority: prioritySelect.value,
        completed: false,
        category: currentCategory,
        createdAt: new Date().toLocaleDateString('fr-FR'),
        dueDate,
        dueTime,
        tags: parseTags(tagsInput.value)
    };

    if (isCloudMode()) {
        const user = currentUser;
        const categoryId = categoryMap.get(currentCategory);
        if (!categoryId) {
            showToast(t('selectCategoryAlert'));
            return;
        }

        const { data, error } = await supabaseClient
            .from('tasks')
            .insert({
                user_id: user.id,
                category_id: categoryId,
                text: task.text,
                priority: task.priority,
                completed: task.completed,
                tags: task.tags,
                due_date: task.dueDate || null,
                due_time: task.dueTime || null
            })
            .select('id, created_at')
            .single();
        if (!isCloudMode() || currentUser !== user) return;

        if (error) {
            showToast(t('cloudSaveError'));
            console.error(error);
            return;
        }

        task.id = data.id;
        task.createdAt = data.created_at ? new Date(data.created_at).toLocaleDateString('fr-FR') : task.createdAt;
    }

    tasks.unshift(task);
    taskInput.value = '';
    dueDateInput.value = '';
    dueTimeInput.value = '';
    tagsInput.value = '';
    prioritySelect.value = 'B';
    taskInput.focus();

    if (!isCloudMode()) saveLocalData();
    renderAll();
    showToast(t('taskAdded'));
    checkDueNotifications();
}

function parseTags(value) {
    return value
        .split(',')
        .map((tag) => sanitizeText(tag.trim()).slice(0, 24))
        .filter(Boolean)
        .slice(0, 10);
}

async function confirmedChange(makeQuery, expected, live) {
    try {
        const {data,error} = await makeQuery().select('id');
        if (!live()) return false;
        const ids = new Set((data || []).map(row=>row.id));
        if (error || ids.size !== expected.length || !expected.every(id=>ids.has(id))) throw Error('Unconfirmed mutation');
        return true;
    } catch {
        if (live()) {
            showToast(t('cloudSaveError'));
            if (await loadCloudData()) renderAll();
        }
        return false;
    }
}

async function deleteTask(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    if (isCloudMode()) {
        const owner = currentUser.id, live = () => isCloudMode() && currentUser.id === owner;
        if (!await confirmedChange(() => supabaseClient.from('tasks').delete().eq('id', id).eq('user_id', owner), [id], live) || !live()) return;
    }

    tasks = tasks.filter((item) => item.id !== id);
    if (!isCloudMode()) saveLocalData();
    renderAll();
    showToast(t('taskDeleted'));
}

async function toggleTask(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const nextCompleted = !task.completed;
    if (isCloudMode()) {
        const owner = currentUser.id, live = () => isCloudMode() && currentUser.id === owner;
        if (!await confirmedChange(() => supabaseClient.from('tasks').update({ completed: nextCompleted }).eq('id', id).eq('user_id', owner), [id], live) || !live()) return;
    }

    task.completed = nextCompleted;
    if (!isCloudMode()) saveLocalData();
    renderAll();
}

async function changePriority(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    if (task.priority === 'C') {
        await updateTaskPriority(task, 'B');
        return;
    }

    if (task.priority === 'A') {
        await updateTaskPriority(task, 'B');
        return;
    }

    taskWaitingPriorityChoice = id;
    openPriorityChoiceModal();
}

async function updateTaskPriority(task, priority) {
    if (isCloudMode()) {
        const owner = currentUser.id, live = () => isCloudMode() && currentUser.id === owner;
        if (!await confirmedChange(() => supabaseClient.from('tasks').update({ priority }).eq('id', task.id).eq('user_id', owner), [task.id], live) || !live()) return;
    }

    task.priority = priority;
    if (!isCloudMode()) saveLocalData();
    renderAll();
    showToast(t('priorityUpdated'));
}

function openPriorityChoiceModal() {
    priorityModal.classList.add('open');
    priorityModal.setAttribute('aria-hidden', 'false');
}

function closePriorityChoiceModal() {
    priorityModal.classList.remove('open');
    priorityModal.setAttribute('aria-hidden', 'true');
    taskWaitingPriorityChoice = null;
}

async function setPriorityFromModal(priority) {
    if (!taskWaitingPriorityChoice) return;
    const task = tasks.find((item) => item.id === taskWaitingPriorityChoice);
    if (task) await updateTaskPriority(task, priority);
    closePriorityChoiceModal();
}

/**
 * Rendu des tâches avec filtres avancés (Phase 1.2)
 */
/** ✅ Ouvrir formulaire éditeur avec pré-remplissage champs existants */
function openEditModal(taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return console.error('Tâche introuvable pour édition:', taskId);
    taskWaitingEdit = taskId;

    const editTaskText = document.getElementById('editTaskText');
    const editTaskPriority = document.getElementById('editTaskPriority');
    const editTaskTags = document.getElementById('editTaskTags');
    const editTaskDueDate = document.getElementById('editTaskDueDate');
    const editTaskDueTime = document.getElementById('editTaskDueTime');
    const editTaskCompleted = document.getElementById('editTaskCompleted');

    if (editTaskText) editTaskText.value = task.text;
    if (editTaskPriority) editTaskPriority.value = task.priority || 'B';
    if (editTaskTags) editTaskTags.value = task.tags ? task.tags.join(', ') : '';
    if (editTaskDueDate) {
        if (task.dueDate) editTaskDueDate.value = task.dueDate;
        else editTaskDueDate.value = '';
    }
    if (editTaskDueTime) editTaskDueTime.value = task.dueTime || '';
    if (editTaskCompleted) editTaskCompleted.checked = Boolean(task.completed);

    const modal = document.getElementById('editTaskModal');
    if (modal) {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }
    if (editTaskText) editTaskText.focus();
}

function closeEditTaskModal() {
    const modal = document.getElementById('editTaskModal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }
    taskWaitingEdit = null;
}

async function updateTaskFromEditForm() {
    if (!taskWaitingEdit) return console.warn('Aucune tâche en attente d\'édition');
    const taskIndex = tasks.findIndex(t => t.id === taskWaitingEdit);
    if (taskIndex === -1) return;
    const originalTask = tasks[taskIndex];

    const editTaskText = document.getElementById('editTaskText');
    const editTaskPriority = document.getElementById('editTaskPriority');
    const editTaskTags = document.getElementById('editTaskTags');
    const editTaskDueDate = document.getElementById('editTaskDueDate');
    const editTaskDueTime = document.getElementById('editTaskDueTime');
    const editTaskCompleted = document.getElementById('editTaskCompleted');

    const text = sanitizeText(editTaskText?.value || '').slice(0, 160);
    if (!text) { showToast(t('enterTask')); return; }
    const priority = editTaskPriority ? editTaskPriority.value : 'B';
    if (!['A', 'B', 'C'].includes(priority)) { showToast(t('invalidPriority')); return; }

    const tagsInput = editTaskTags ? editTaskTags.value : '';
    const tags = parseTags(tagsInput);
    const dueDate = editTaskDueDate ? editTaskDueDate.value : '';
    let dueTime = '';
    if (editTaskDueTime && editTaskDueTime.value) {
        const timeVal = editTaskDueTime.value;
        if (/^\d{2}:\d{2}$/.test(timeVal)) dueTime = timeVal;
    }
    // Une échéance passée inchangée ne bloque pas une correction du texte.
    if (dueDate !== (originalTask.dueDate || '') || dueTime !== (originalTask.dueTime || '')) {
        const dueValidation = validateDueDateTime(dueDate, dueTime);
        if (!dueValidation.valid) { showToast(t(dueValidation.messageKey)); return; }
    }
    const completed = editTaskCompleted ? editTaskCompleted.checked : false;

    const updatedTask = { ...originalTask, text, priority, tags, dueDate, dueTime, completed };

    if (isCloudMode() && supabaseClient) {
        const user = currentUser;
        try {
            const updateData = { text: updatedTask.text, priority: updatedTask.priority, tags: updatedTask.tags, due_date: updatedTask.dueDate || null, due_time: updatedTask.dueTime || null, completed: updatedTask.completed };
            const { data, error } = await supabaseClient.from('tasks').update(updateData).eq('id', originalTask.id).eq('user_id', user.id).select('id');
            if (currentUser !== user || !isCloudMode()) return;
            if (error) throw error;
            if (data?.length !== 1 || data[0].id !== originalTask.id) throw new Error('Aucune ligne modifiée');
            const index = tasks.findIndex(task => task.id === originalTask.id);
            if (index === -1) return;
            tasks[index] = updatedTask;
            // ✅ NE PAS sauvegarder en localStorage en mode cloud (données source = Supabase)
            renderAll();
            showToast(t('taskUpdated'));
        } catch (err) {
            if (currentUser !== user || !isCloudMode()) return;
            console.error('Erreur sauvegarde cloud:', err);
            showToast(t('cloudSaveError', { message: err.message }));
            return;
        }
    } else {
        tasks[taskIndex] = updatedTask;
        saveLocalData();
        renderAll();
        showToast(t('taskUpdated'));
    }
    if (taskWaitingEdit === originalTask.id) closeEditTaskModal();
}


function getVisibleTasks() {
    if (!currentCategory) return [];

    let categoryTasks = tasks.filter((task) => task.category === currentCategory);

    // ✅ Filtre standard: Toutes / Actives / Terminées (currentFilter)
    if (currentFilter === 'active') {
        categoryTasks = categoryTasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        categoryTasks = categoryTasks.filter(task => task.completed);
    }

    // ✅ Filtre recherche textuelle sur titre + tags + catégoies
    const searchInput = document.getElementById('searchTextInput');
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (searchQuery) {
        categoryTasks = categoryTasks.filter(task =>
            task.text.toLowerCase().includes(searchQuery) ||
            ((task.tags || []).some(tag => tag.toLowerCase().includes(searchQuery)) ||
             currentCategory && currentCategory.toLowerCase().includes(searchQuery))
        );
    }

    // ✅ Filtre par priorité (A, B, C) - si valeur définie différent de 'all'
    const priorityFilter = filterPriority || 'all';
    if (priorityFilter !== 'all') {
        categoryTasks = categoryTasks.filter(task => (task.priority || 'B') === priorityFilter);
    }

    // ✅ Filtre par tag - si tag sélectionné (non vide, pas 'all')
    const activeTag = filterTag || null;
    if (activeTag && activeTag !== 'all') {
        categoryTasks = categoryTasks.filter(task =>
            task.tags && task.tags.some(t => t.toLowerCase() === activeTag.toLowerCase())
        );
    }

    // ✅ Filtre par date échéance - si valeur définie
    const dueDateFilter = filterDueDate || null;
    if (dueDateFilter) {
        if (dueDateFilter === 'today') {
            // Tâches avec échéance aujourd'hui
            const today = getTodayIso();
            categoryTasks = categoryTasks.filter(task => task.dueDate && task.dueDate === today);
        } else if (dueDateFilter === 'tomorrow') {
            // Demain
            const tomorrow = getRelativeIso(1);
            categoryTasks = categoryTasks.filter(task => task.dueDate && task.dueDate === tomorrow);
        } else if (dueDateFilter === 'overdue') {
            // En retard + pas terminé - utilise isDeadlinePast pour cohérence
            const today = getTodayIso();
            categoryTasks = categoryTasks.filter(task =>
                !task.completed && task.dueDate && isDeadlinePast(task.dueDate, task.dueTime)
            );
        } else if (dueDateFilter === 'week' || dueDateFilter === 'month') {
            const start = new Date();
            if (dueDateFilter === 'week') start.setDate(start.getDate() - (start.getDay() + 6) % 7);
            else start.setDate(1);
            const end = new Date(start);
            if (dueDateFilter === 'week') end.setDate(end.getDate() + 7);
            else end.setMonth(end.getMonth() + 1);
            const from = localCalendarIso(start), until = localCalendarIso(end);
            categoryTasks = categoryTasks.filter(({dueDate}) => dueDate && dueDate >= from && dueDate < until);
        }
    }

    return categoryTasks;
}

let renderedDeadlineState;

function getDeadlineRenderState() {
    // The calendar day also changes relative filters and the Today/Tomorrow labels.
    return JSON.stringify([getTodayIso(), tasks.filter(task =>
        currentCategory && task.category === currentCategory && !task.completed &&
        isDeadlinePast(task.dueDate, task.dueTime)
    ).map(task => task.id)]);
}

function refreshDeadlineView() {
    if (document.hidden) return;
    if (renderedDeadlineState !== getDeadlineRenderState()) renderTasks();
    updateDashboard();
}

function renderTasks() {
    renderedDeadlineState = getDeadlineRenderState();
    taskList.innerHTML = '';

    if (!currentCategory) {
        emptyState.classList.add('show');
        emptyStateText.textContent = t('emptyNoCategory');
        return;
    }

    const visibleTasks = getVisibleTasks().sort(sortTasks);

    if (visibleTasks.length === 0) {
        emptyState.classList.add('show');
        emptyStateText.textContent = t('emptyNoTasks');
        return;
    }

    emptyState.classList.remove('show');

    visibleTasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''} priority-${task.priority.toLowerCase()}`;

        const checkbox = document.createElement('button');
        checkbox.type = 'button';
        checkbox.className = `task-checkbox ${task.completed ? 'checked' : ''}`;
        checkbox.textContent = task.completed ? '✓' : '';
        checkbox.addEventListener('click', () => toggleTask(task.id));

        const main = document.createElement('div');
        main.className = 'task-main';

        const title = document.createElement('p');
        title.className = 'task-title';
        title.textContent = task.text;

        const meta = document.createElement('div');
        meta.className = 'task-meta';
        meta.appendChild(createPriorityBadge(task.priority));
        meta.appendChild(createMetaPill(`${t('created')} ${task.createdAt}`));
        meta.appendChild(createDuePill(task.dueDate, task.dueTime, task.completed));

        const tags = document.createElement('div');
        tags.className = 'task-tags';
        task.tags.forEach((tag) => {
            const tagElement = document.createElement('span');
            tagElement.className = 'tag-pill';
            tagElement.textContent = `#${tag}`;
            tags.appendChild(tagElement);
        });

        main.appendChild(title);
        main.appendChild(meta);
        if (task.tags.length) main.appendChild(tags);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const priorityBtn = document.createElement('button');
        priorityBtn.type = 'button';
        priorityBtn.className = 'task-action-btn';
        priorityBtn.textContent = t('changePriority');
        priorityBtn.addEventListener('click', () => changePriority(task.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'task-action-btn delete-task-btn';
        deleteBtn.textContent = t('deleteTask');
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        // ✅ Bouton édition tâche
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'task-action-btn edit-task-btn';
        editBtn.textContent = '✏️';
        editBtn.title = t('editTask');
        editBtn.setAttribute('aria-label', t('editTask'));
        editBtn.addEventListener('click', () => openEditModal(task.id));

        actions.appendChild(priorityBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(main);
        li.appendChild(actions);
        taskList.appendChild(li);
    });
}

function sortTasks(a, b) {
    if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
    const priorityOrder = { A: 0, B: 1, C: 2 };
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;

    const aDue = getDueComparable(a);
    const bDue = getDueComparable(b);
    if (aDue && bDue) return aDue.localeCompare(bDue);
    if (aDue) return -1;
    if (bDue) return 1;
    return 0;
}

function getDueComparable(task) {
    if (!task.dueDate) return '';
    return `${task.dueDate}T${task.dueTime || '23:59'}`;
}

function createPriorityBadge(priority) {
    const badge = document.createElement('span');
    badge.className = `priority-badge priority-${priority.toLowerCase()}`;
    badge.textContent = priority;
    return badge;
}

function createMetaPill(text) {
    const pill = document.createElement('span');
    pill.className = 'meta-pill';
    pill.textContent = text;
    return pill;
}

function createDuePill(dueDate, dueTime, completed) {
    const pill = document.createElement('span');
    const status = getDueStatus(dueDate, dueTime, completed);
    pill.className = `meta-pill ${status.className}`;
    pill.textContent = status.label;
    return pill;
}

function getDueStatus(dueDate, dueTime = '', completed = false) {
    if (!dueDate) return { label: t('noDueDate'), className: '' };

    const today = getTodayIso();
    const tomorrow = getRelativeIso(1);
    const formatted = formatDateTime(dueDate, dueTime);

    if (!completed && isDeadlinePast(dueDate, dueTime)) return { label: `${t('overdueLabel')} · ${formatted}`, className: 'due-overdue' };
    if (!completed && dueDate === today) return { label: `${t('today')} · ${formatted}`, className: 'due-today' };
    if (dueDate === tomorrow) return { label: `${t('tomorrow')} · ${formatted}`, className: '' };
    return { label: `${t('dueAt')} · ${formatted}`, className: '' };
}

function formatDateTime(isoDate, time = '') {
    if (!isoDate) return '';
    const formattedDate = new Date(`${isoDate}T00:00:00`).toLocaleDateString(currentLanguage, {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
    return time ? `${formattedDate} ${time}` : formattedDate;
}

function validateDueDateTime(dueDate, dueTime) {
    if (!dueDate) return dueTime ? { valid: false, messageKey: 'timeNeedsDate' } : { valid: true };

    const today = getTodayIso();
    if (dueDate < today) return { valid: false, messageKey: 'dueDateInPast' };
    if (dueDate > today) return { valid: true };
    if (!dueTime) return { valid: true };
    if (isDeadlinePast(dueDate, dueTime)) return { valid: false, messageKey: 'dueTimeInPast' };
    return { valid: true };
}

function isDeadlinePast(dueDate, dueTime) {
    if (!dueDate) return false;
    if (!dueTime) return dueDate < getTodayIso();
    const deadline = new Date(`${dueDate}T${dueTime}:00`);
    return deadline.getTime() <= Date.now();
}

function getTodayIso() {
    return localCalendarIso(new Date());
}

function getRelativeIso(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return localCalendarIso(date);
}

function localCalendarIso(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function populateDueTimes() {
    const previousValue = dueTimeInput.value;
    dueTimeInput.innerHTML = '';

    const emptyOption = document.createElement('option');
    emptyOption.value = '';
    emptyOption.textContent = t('noTime');
    dueTimeInput.appendChild(emptyOption);

    for (let hour = 0; hour < 24; hour += 1) {
        for (let minute = 0; minute < 60; minute += 15) {
            const value = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            const option = document.createElement('option');
            option.value = value;
            option.textContent = value;
            dueTimeInput.appendChild(option);
        }
    }

    dueTimeInput.value = previousValue || '';

    // ✅ Populate edit modal time select too
    const editDueTime = document.getElementById('editTaskDueTime');
    if (editDueTime) {
        const prevEdit = editDueTime.value;
        editDueTime.innerHTML = '';
        const emptyOpt = document.createElement('option');
        emptyOpt.value = '';
        emptyOpt.textContent = t('noTime');
        editDueTime.appendChild(emptyOpt);
        for (let hour = 0; hour < 24; hour += 1) {
            for (let minute = 0; minute < 60; minute += 15) {
                const value = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
                const option = document.createElement('option');
                option.value = value;
                option.textContent = value;
                editDueTime.appendChild(option);
            }
        }
        editDueTime.value = prevEdit || '';
    }
}

function clearCompleted() { return removeCategoryTasks(true); }
function deleteAll() { return removeCategoryTasks(false); }
async function removeCategoryTasks(onlyCompleted) {
    const name = currentCategory;
    if (!name) return;
    const ids = tasks.filter(t=>t.category === name && (!onlyCompleted || t.completed)).map(t=>t.id);
    if (!ids.length) return showToast(t(onlyCompleted ? 'noCompletedTasks' : 'noTasksToDelete'));
    if (!confirm(t(onlyCompleted ? 'deleteCompletedConfirm' : 'deleteAllConfirm'))) return;
    if (isCloudMode()) {
        const owner = currentUser.id, categoryId = categoryMap.get(name);
        if (!categoryId) return showToast(t('cloudSaveError'));
        const live = () => isCloudMode() && currentUser.id === owner;
        // Ne pas supprimer de lignes arrivées après la confirmation.
        for (let i=0; i<ids.length; i+=50) {
            const batch = ids.slice(i,i+50);
            const make = () => {
                let q = supabaseClient.from('tasks').delete().eq('user_id',owner).eq('category_id',categoryId).in('id',batch);
                return onlyCompleted ? q.eq('completed',true) : q;
            };
            if (!live() || !await confirmedChange(make,batch,live) || !live()) return;
        }
    }
    const removed = new Set(ids);
    tasks = tasks.filter(task=>!removed.has(task.id));
    if (!isCloudMode()) saveLocalData();
    renderAll();
}

function deleteCurrentCategory() {
    if (currentCategory) deleteCategory(currentCategory);
}

function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const active = total - completed;
    const today = getTodayIso();
    const overdue = tasks.filter((task) => task.dueDate && isDeadlinePast(task.dueDate, task.dueTime) && !task.completed).length;
    const dueToday = tasks.filter((task) => task.dueDate === today && !task.completed).length;

    dashboardElements.total.textContent = total;
    dashboardElements.active.textContent = active;
    dashboardElements.completed.textContent = completed;
    dashboardElements.overdue.textContent = overdue;
    dashboardElements.today.textContent = dueToday;

    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    dashboardElements.progressPercent.textContent = `${percent}%`;
    dashboardElements.progressFill.style.width = `${percent}%`;
    dashboardElements.progressText.textContent = total === 0 ? t('noProgress') : t('progressText', { done: completed, total });

    // La répartition A/B/C ne compte que les tâches actives.
    // Une tâche terminée reste dans Total et Terminées, mais disparaît des priorités.
    const activeTasks = tasks.filter((task) => !task.completed);
    const priorityCounts = {
        A: activeTasks.filter((task) => task.priority === 'A').length,
        B: activeTasks.filter((task) => task.priority === 'B').length,
        C: activeTasks.filter((task) => task.priority === 'C').length
    };

    dashboardElements.priorityACount.textContent = priorityCounts.A;
    dashboardElements.priorityBCount.textContent = priorityCounts.B;
    dashboardElements.priorityCCount.textContent = priorityCounts.C;
    dashboardElements.priorityABar.style.width = `${getBarWidth(priorityCounts.A, active)}%`;
    dashboardElements.priorityBBar.style.width = `${getBarWidth(priorityCounts.B, active)}%`;
    dashboardElements.priorityCBar.style.width = `${getBarWidth(priorityCounts.C, active)}%`;
}

function getBarWidth(value, total) {
    if (value <= 0 || total <= 0) return 0;
    return Math.max(8, Math.round((value / total) * 100));
}

let guestImportPending = false;

function readGuestImport() {
    const names = JSON.parse(localStorage.getItem(storageKeys.categories) ?? '[]');
    const raw = JSON.parse(localStorage.getItem(storageKeys.tasks) ?? '[]');
    if (!Array.isArray(names) || !Array.isArray(raw)) throw Error('Invalid guest data');
    const categoryNames = new Set();
    const ids = new Set();
    function addName(name) {
        if (typeof name !== 'string' || !name.trim() || name.length > 40) throw Error('Invalid category');
        categoryNames.add(name);
    }
    names.forEach(addName);
    const rows = raw.map(task => {
        if (!task || typeof task.id !== 'string' || !task.id || ids.has(task.id) ||
            typeof task.text !== 'string' || !task.text.trim()) throw Error('Invalid guest task');
        ids.add(task.id);
        addName(task.category);
        return task;
    });
    return { categoryNames, rows };
}

async function guestImportTaskId(owner, source) {
    // Namespaced UUIDv8 derived from the persisted task identity, not its editable content.
    const bytes = new TextEncoder().encode(JSON.stringify(['Taskflow/guest-import/v1', owner, source]));
    const uuid = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)).slice(0, 16);
    uuid[6] = (uuid[6] & 0x0f) | 0x80;
    uuid[8] = (uuid[8] & 0x3f) | 0x80;
    const hex = Array.from(uuid, byte => byte.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}

async function handleExplicitGuestImport({ afterSignup = false } = {}) {
    if (!isCloudMode() || guestImportPending) return;
    const user = currentUser, owner = user.id;
    const live = () => isCloudMode() && currentUser === user;
    async function verifySession() {
        const {data,error} = await supabaseClient.auth.getSession();
        if (!live() || error || data?.session?.user?.id !== owner) throw Error('Session changed');
        return data.session.user;
    }
    async function ensureRow(table, payload, key, value) {
        await verifySession();
        const {data,error} = await supabaseClient.from(table).insert(payload).select('id').single();
        if (!live()) throw Error('Session changed');
        if (!error && typeof data?.id === 'string' && data.id && (key !== 'id' || data.id === value)) return data.id;
        if (error?.code !== '23505') throw error || Error('Unconfirmed insert');
        // A conflict is only recoverable if the expected row is readable under this owner.
        await verifySession();
        const existing = await supabaseClient.from(table).select('id').eq('user_id',owner).eq(key,value).single();
        if (!live() || existing.error || !existing.data?.id || (key === 'id' && existing.data.id !== value)) {
            throw Error('Unconfirmed conflict');
        }
        return existing.data.id;
    }
    guestImportPending = true;
    try {
        const {categoryNames, rows} = readGuestImport();
        if (!categoryNames.size && !rows.length) {
            if (!afterSignup) showToast(t('importEmpty'));
            return;
        }
        const sessionUser = await verifySession();
        if (Number(localStorage.getItem(`guestImportCount_${owner}`)) > 0) {
            showToast(t('guestLegacyImportBlocked'));
            return;
        }
        if (!confirm(t('confirmGuestImport', {account:sessionUser.email || owner}))) return;
        const prepared = await Promise.all(rows.map(async task => ({
            id:await guestImportTaskId(owner,task.id), user_id:owner, category:task.category,
            text:task.text, priority:task.priority ?? 'B', completed:task.completed ?? false,
            tags:task.tags ?? [], due_date:task.dueDate || null,
            due_time:normalizeTimeValue(task.dueTime || task.due_time) || null
        })));
        const categoryIds = new Map();
        for (const name of categoryNames) {
            categoryIds.set(name, await ensureRow('categories', {user_id:owner,name}, 'name', name));
        }
        for (const {category,...task} of prepared) {
            await ensureRow('tasks', {...task,category_id:categoryIds.get(category)}, 'id', task.id);
        }
        const loaded = await loadCloudData();
        if (!live()) return;
        if (loaded) renderAll();
        const visibleIds = new Set(tasks.map(task=>task.id));
        if (!loaded || ![...categoryNames].every(name=>categoryMap.get(name)===categoryIds.get(name)) ||
            !prepared.every(row=>visibleIds.has(row.id))) throw Error('Import not confirmed in cloud view');
        showToast(t('guestImportVerified'));
    } catch {
        if (live()) showToast(t('guestImportRetry'));
    } finally {
        guestImportPending = false;
    }
}

async function deleteAccount() {
    if (!isCloudMode()) return;

    const confirmed = confirm(t('deleteAccountConfirm'));
    if (!confirmed) return;

    try {
        const { error } = await supabaseClient.rpc('delete_my_account');
        if (error) throw error;

        currentUser = null;
        currentProfile = null;
        currentMode = 'guest';
        categories = [];
        tasks = [];
        categoryMap = new Map();
        selectTaskCategory(null);

        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }

        showAuthGate();
        updateAuthUI();
        renderAll();
        showToast(t('deleteAccountSuccess'));
    } catch (error) {
        console.error(error);
        showToast(t('deleteAccountError', { message: error.message }));
    }
}

async function enableNotifications() {
    if (!('Notification' in window)) {
        showToast(t('alertsUnavailable'));
        return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
        notificationsEnabled = true;
        localStorage.setItem(storageKeys.notifications, 'true');
        showToast(t('alertsEnabled'));
        checkDueNotifications(true);
    } else {
        showToast(t('alertsDenied'));
    }
}

function checkDueNotifications(force = false) {
    if (!notificationsEnabled || !('Notification' in window) || Notification.permission !== 'granted') return;

    const today = getTodayIso();
    const notifiedKeys = readJson(storageKeys.notified, []);
    const nextKeys = [...notifiedKeys];

    tasks.forEach((task) => {
        if (task.completed || !task.dueDate) return;

        let message = '';
        let status = '';
        if (isDeadlinePast(task.dueDate, task.dueTime)) {
            status = 'overdue';
            message = t('notificationOverdue', { task: task.text });
        } else if (task.dueDate === today) {
            status = 'today';
            message = t('notificationDueToday', { task: task.text });
        }
        if (!message) return;

        const key = `${today}-${task.id}-${status}`;
        if (!force && nextKeys.includes(key)) return;

        new Notification(t('notificationTitle'), { body: message });
        nextKeys.push(key);
    });

    localStorage.setItem(storageKeys.notified, JSON.stringify(nextKeys.slice(-300)));
}

function syncPomodoro() {
    if (timerEnd === null) return;
    remainingMs = Math.max(0, timerEnd - Date.now());
    timerSeconds = Math.ceil(remainingMs / 1000);
    if (!remainingMs) {
        resetPomodoro();
        showToast(t('pomodoroFinished'));
        if (notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
            new Notification(t('notificationTitle'), {body: t('pomodoroFinished')});
        }
    } else updateTimerDisplay();
}

function startPomodoro() {
    if (timerEnd !== null) return;
    timerEnd = Date.now() + remainingMs;
    timerInterval = setInterval(syncPomodoro, 1000);
}

function pausePomodoro() {
    syncPomodoro();
    clearInterval(timerInterval);
    timerInterval = timerEnd = null;
}

function resetPomodoro() {
    clearInterval(timerInterval);
    timerInterval = timerEnd = null;
    remainingMs = 25 * 60 * 1000;
    timerSeconds = remainingMs / 1000;
    updateTimerDisplay();
}

document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        syncPomodoro();
        refreshDeadlineView();
    }
});

function updateTimerDisplay() {
    const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const seconds = String(timerSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

function sanitizeText(value) {
    return String(value || '')
        .replace(/[\u0000-\u001F\u007F]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function normalizeTimeValue(value) {
    if (!value) return '';
    const match = String(value).match(/^(\d{2}:\d{2})/);
    return match ? match[1] : '';
}

/** ✅ Sélectionner une option dans un select par sa valeur */
function selectOptionByValue(selectElement, value) {
    if (!selectElement || !value) return false;
    for (let i = 0; i < selectElement.options.length; i++) {
        if (selectElement.options[i].value === value) {
            selectElement.selectedIndex = i;
            return true;
        }
    }
    return false;
}
