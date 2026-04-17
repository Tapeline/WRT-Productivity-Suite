function cleanInput(str) {
    return str.replace(/\n/g, " ");
}

var DataStore = {
    isCleanLaunch: function () {
        return Storage.loadOrDefault("launched", null) === null;
    },
    markLaunched: function () {
        Storage.save("launched", "yes");
    },
    getTasks: function (listName) {
        var rawTasksData = Storage.loadOrDefault("tasks-" + listName, "\n").split("\n");
        var tasks = [];
        for (var i = 0; i < rawTasksData.length; i++) {
            if (rawTasksData[i].length > 1)
                tasks.push({
                    name: rawTasksData[i].substring(1),
                    isDone: rawTasksData[i].charAt(0) === "v"
                })
        }
        return tasks;
    },
    saveTasks: function (listName, tasks) {
        var rawTasksData = "";
        for (var i = 0; i < tasks.length; i++) {
            var task = tasks[i];
            rawTasksData += (task.isDone? "v" : "o") + task.name +
                (i + 1 < tasks.length? "\n" : "");
        }
        Storage.save("tasks-" + listName, rawTasksData);
    },
    getListNames: function () {
        var listNames = [];
        var rawListNames = Storage.loadOrDefault("lists", "").split("\n");
        for (var i = 0; i < rawListNames.length; i++) {
            if (rawListNames[i].length > 0) {
                listNames.push(rawListNames[i]);
            }
        }
        return listNames;
    },
    saveListNames: function (listNames) {
        var raw = "";
        for (var i = 0; i < listNames.length; i++) {
            raw += listNames[i] + (i + 1 < listNames.length? "\n" : "");
        }
        Storage.save("lists", raw);
    },
    getMainListName: function () {
        return Storage.loadOrDefault("main", null);
    },
    saveMainListName: function (listName) {
        Storage.save("main", listName);
    },
    getWidgetPreferredLayout: function () {
        return Storage.loadOrDefault("widgetPreferredLayout", "1col");
    },
    saveWidgetPreferredLayout: function (layout) {
        Storage.save("widgetPreferredLayout", layout);
    }
};

var App = {
    lists: [],
    mainList: null,

    init: function () {
        if (DataStore.isCleanLaunch()) {
            DataStore.saveListNames(["Default"]);
            DataStore.saveMainListName("Default");
            DataStore.saveTasks("Default", [
                {name: "Create tasks with + button", isDone: false},
                {name: "Edit this text with pencil", isDone: false},
                {name: "Mark done with box on the left", isDone: true},
                {name: "Delete with bin on the right", isDone: false}
            ])
            DataStore.markLaunched();
        }
        App.lists = DataStore.getListNames();
        App.mainList = DataStore.getMainListName();
    },

    navigateToList: function (listNo) {
        FullscreenView.currentList = App.lists[listNo];
        FullscreenView.currentScreen = "task-list";
        FullscreenView.render();
    },

    navigateToListList: function () {
        FullscreenView.currentScreen = "list-list";
        FullscreenView.render();
    },

    navigateToSettings: function () {
        FullscreenView.currentScreen = "settings";
        FullscreenView.render();
    },

    addList: function () {
        var name = prompt("Enter new list name", "");
        if (name) {
            App.lists.push(name);
            DataStore.saveListNames(App.lists);
            FullscreenView.render();
        }
    },

    addTask: function (listName) {
        var name = prompt("Enter new task", "");
        if (name) {
            var list = DataStore.getTasks(listName);
            list.push({name: name, isDone: false});
            DataStore.saveTasks(listName, list);
            FullscreenView.render();
        }
    },

    markTaskDone: function (listName, taskNo, isDone) {
        var list = DataStore.getTasks(listName);
        list[taskNo].isDone = isDone;
        DataStore.saveTasks(listName, list);
        FullscreenView.render();
    },

    deleteTask: function (listName, taskNo) {
        var list = DataStore.getTasks(listName);
        var newList =[];
        for (var i = 0; i < list.length; i++) {
            if (i !== taskNo) {
                newList.push(list[i]);
            }
        }
        DataStore.saveTasks(listName, newList);
        FullscreenView.render();
    },

    editTask: function (listName, taskNo) {
        var name = prompt("Enter new task name", "");
        if (name) {
            var list = DataStore.getTasks(listName);
            list[taskNo].name = name;
            DataStore.saveTasks(listName, list);
            FullscreenView.render();
        }
    },

    editList: function (listNo) {
        var name = prompt("Enter new list name", "");
        if (name) {
            App.lists[listNo] = name;
            DataStore.saveListNames(App.lists);
            FullscreenView.render();
        }
    },

    deleteList: function (listNo) {
        var newLists = [];
        for (var i = 0; i < App.lists.length; i++) {
            if (i !== listNo) {
                newLists.push(App.lists[i]);
            }
        }
        App.lists = newLists;
        DataStore.saveListNames(App.lists);
    },

    exit: function () {
        window.close();
    },

    setMainList: function (listNo) {
        App.mainList = App.lists[listNo];
        DataStore.saveMainListName(App.lists[listNo]);
        FullscreenView.render();
    },

};
