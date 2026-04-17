var FullscreenView = {
    SET_LIMIT_ID: 10002000,
    ABOUT_MENU_ID: 10001000,

    activate: function () {
        App.init();
        FullscreenView.render();
        FullscreenView.setupMenu();
    },

    setupMenu: function () {
        menu.clear();
        var setLimit = new MenuItem("Set daily limit", FullscreenView.SET_LIMIT_ID);
        setLimit.onSelect = function (id) {
            App.setDailyLimit();
        }
        var about = new MenuItem("About", FullscreenView.ABOUT_MENU_ID);
        about.onSelect = function (id) {
            alert("Productivity Suite Habit Tracker\nBuild #" +
                BUILD + "\nBy Tapeline\nGNU GPL v3.0")
        }
        menu.append(about);
    },

    render: function () {
        var remaining = App.getRemaining();
        var meals = DataStore.getMeals();
        var renderedList = "";
        for (var i = 0; i < meals.length; i++) {
            renderedList += "<li>" + meals[i].toString() + " kCal</li>";
        }
        document.getElementById("fullscreen-main-counter").innerHTML =
            remaining.toString();
        document.getElementById("fullscreen-list").innerHTML =
            renderedList;
        var elems = document.getElementsByClassName(    'app-title');
        for (var j = 0; j < elems.length; j++) {
            elems[j].style.width = (window.innerWidth - 96).toString() + 'px';
        }
    }
};

