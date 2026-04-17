var HomescreenView = {
    activate: function () {
        App.init();
        HomescreenView.render();
    },

    render: function () {
        var layout = DataStore.getWidgetPreferredLayout();
        UI.hideAll("widget-layout");
        if (layout === "1col") {
            HomescreenView.render1Col();
            UI.show("widget-1-col");
        } else if (layout === "2col") {
            HomescreenView.render2Col();
            UI.show("widget-2-col");
        }
    },

    render1Col: function () {
        var html = "";
        if (App.mainList === null) {
            html = '<span class="big-msg">No main list selected to render.</span>';
            document.getElementById("widget-1-col").innerHTML = html;
            return;
        }
        var origList = DataStore.getTasks(App.mainList);
        var list = [];
        for (var i = 0; i < origList.length; i++) {
            if (!origList[i].isDone) {
                list.push(origList[i]);
            }
        }
        for (var i = 0; i < origList.length; i++) {
            if (origList[i].isDone) {
                list.push(origList[i]);
            }
        }
        if (list.length === 0) {
            html = '<span class="big-msg">No tasks left, you\'re awesome!</span>';
        } else {
            for (var i = 0; i < list.length; i++) {
                html += "<div class='task'>";
                if (list[i].isDone) {
                    html += "<img src='img/icons/ok-sm-bk.png' alt='[v]'/>"
                } else {
                    html += "<img src='img/icons/box-sm-bk.png' alt='[ ]'/>"
                }
                html += "<span>" + truncateString(list[i].name, 50) + "</span>";
                html += "</div>";
            }
        }
        document.getElementById("widget-1-col").innerHTML = html;
    },

    render2Col: function () {
        var html = "";
        if (App.mainList === null) {
            html = '<span class="big-msg">No main list selected to render.</span>';
            document.getElementById("widget-1-col").innerHTML = html;
            return;
        }
        var origList = DataStore.getTasks(App.mainList);
        var list = [];
        for (var i = 0; i < origList.length; i++) {
            if (!origList[i].isDone) {
                list.push(origList[i]);
            }
        }
        for (var i = 0; i < origList.length; i++) {
            if (origList[i].isDone) {
                list.push(origList[i]);
            }
        }
        if (list.length === 0) {
            html = '<span class="big-msg">No tasks left, you\'re awesome!</span>';
        } else {
            html += "<table>"
            for (var i = 0; i < list.length; i++) {
                html += "<tr>";
                html += HomescreenView.renderTaskItem(list[i]);
                if (i < list.length) {
                    i++;
                    html += HomescreenView.renderTaskItem(list[i]);
                }
                html += "</tr>";
            }
            html += "</table>";
        }
        document.getElementById("widget-2-col").innerHTML = html;
    },

    renderTaskItem: function (task) {
        var html = "";
        html += "<td class='task'>";
        if (task.isDone) {
            html += "<img src='img/icons/ok-sm-bk.png' alt='[v]'/>"
        } else {
            html += "<img src='img/icons/box-sm-bk.png' alt='[ ]'/>"
        }
        html += "<span>" + truncateString(task.name, 16) + "</span>";
        html += "</td>";
        return html;
    }
};