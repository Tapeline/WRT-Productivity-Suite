var FullscreenView = {
    ABOUT_MENU_ID: 10001000,

    currentScreen: "task-list",
    currentList: null,

    activate: function () {
        App.init();
        FullscreenView.currentList = App.mainList;
        FullscreenView.render();
        if (App.mainList === null) {
            FullscreenView.currentScreen = "list-list";
        } else {
            FullscreenView.currentScreen = "task-list";
        }
    },

    render: function () {
        UI.hideAll("screen");
        UI.show("screen-" + FullscreenView.currentScreen);
        if (FullscreenView.currentScreen === "task-list") {
            FullscreenView.renderTaskList();
        } else if (FullscreenView.currentScreen === "list-list") {
            FullscreenView.renderListList();
        } else if (FullscreenView.currentScreen === "settings") {
            FullscreenView.renderSettings();
        }
    },

    renderTaskList: function () {
        var tasks = DataStore.getTasks(FullscreenView.currentList);
        var taskListDiv = document.getElementById("task-list");
        var html = "";
        for (var i = 0; i < tasks.length; i++) {
            var task = tasks[i];
            html += "<div class='task";
            if (task.isDone) {
                html += " task-done'>";
                html += "<button class='task-button task-button-left' onclick='App.markTaskDone(\"" + FullscreenView.currentList + "\", "+i+", false)'>";
                html += "<img src='img/icons/ok.png' alt='done'/></button>";
            } else {
                html += "'>";
                html += "<button class='task-button task-button-left' onclick='App.markTaskDone(\"" + FullscreenView.currentList + "\", "+i+", true)'>";
                html += "<img src='img/icons/box.png' alt='not done'/></button>";
            }
            html += "<span class='task-name'>" + task.name + "</span>";
            html += "<button class='task-button' onclick='App.editTask(\"" + FullscreenView.currentList + "\", "+i+")'><img src='img/icons/edit.png' alt='edit'/></button>";
            html += "<button class='task-button' onclick='App.deleteTask(\"" + FullscreenView.currentList + "\", "+i+")'><img src='img/icons/delete.png' alt='edit'/></button>";
            html += "</div>"
        }
        taskListDiv.innerHTML = html;
        document.getElementById("task-list-header").innerHTML = FullscreenView.currentList;
    },

    renderListList: function () {
        var listDiv = document.getElementById("list-list");
        var lists = App.lists;
        var html = "";
        for (var i = 0; i < lists.length; i++) {
            html += "<div class='list' style='display: block;'>";
            html += "<button class='task-button task-button-left' style='width: 70%; text-align: left' onclick='App.navigateToList("+i+")'>" ;
            html += "<span class='list-name' style='padding-left: 12px;'>" + lists[i] + "</span></button>";
            html += "<button class='task-button' onclick='App.editList("+i+")'><img src='img/icons/edit.png' alt='edit'/></button>";
            html += "<button class='task-button' onclick='App.deleteList("+i+")'><img src='img/icons/delete.png' alt='delete'/></button>";
            html += "</div>"
        }
        if (lists.length === 0) {
            html = "<p class='content'>No lists for now, create one!</p>"
        }
        listDiv.innerHTML = html;
    },

    renderSettings: function () {
        var listDiv = document.getElementById("settings-lists");
        var lists = App.lists;
        var html = "";
        for (var i = 0; i < lists.length; i++) {
            html += "<div class='settings-list";
            if (lists[i] === App.mainList) {
                html += " list-main'>";
                html += "<button class='task-button task-button-left' onclick='App.setMainList("+i+")'>";
                html += "<img src='img/icons/ok.png' alt='done'/></button>";
            } else {
                html += "'>";
                html += "<button class='task-button task-button-left' onclick='App.setMainList("+i+")'>";
                html += "<img src='img/icons/box.png' alt='not done'/></button>";
            }
            html += "<span class='task-name'>" + lists[i] + "</span>";
            html += "</div>"
        }
        if (lists.length === 0) {
            html = "<p>No lists to select, create one!</p>"
        }
        listDiv.innerHTML = html;
        document.getElementById("build-number").innerHTML = BUILD_NUMBER;
        Settings.initRadio();
    }
};


var Settings = {
    initRadio: function () {
        var layout = DataStore.getWidgetPreferredLayout();
        if (layout === "1col") {
            UI.switchRadio("settings-layout", 0);
        } else if (layout === "2col") {
            UI.switchRadio("settings-layout", 1);
        }
    },
    select1Col: function () {
        UI.switchRadio("settings-layout", 0);
        DataStore.saveWidgetPreferredLayout("1col");
    },
    select2Col: function () {
        UI.switchRadio("settings-layout", 1);
        DataStore.saveWidgetPreferredLayout("2col");
    }
}
