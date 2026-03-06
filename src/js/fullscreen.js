var FullscreenView = {
    ABOUT_MENU_ID: 10001000,

    activate: function () {
        App.init();
        FullscreenView.render();
        FullscreenView.setupMenu();
    },

    setupMenu: function () {
        menu.clear();
        var about = new MenuItem("About", FullscreenView.ABOUT_MENU_ID);
        about.onSelect = function (id) {
            alert("Productivity Suite Habit Tracker\nBuild #" +
                BUILD + "\nBy Tapeline\nGNU GPL v3.0")
        }
        menu.append(about);
    },

    render: function () {
        var html = "";
        html += '<div class="app-header">';
        html += '<button onclick="App.addHabit()" class="btn-left"><img src="img/add.png" alt="+"/></button>';
        html += '<span id="app-title">Habits</span>';
        html += '<button onclick="App.nextDay()" class="btn-right"><img src="img/calendar_week.png" alt=">"/></button>';
        html += '</div>';
        html += '<div class="app-content">';

        if (App.habits.length === 0) {
            html += '<p>No habits yet. Click add!</p>';
        } else {
            html += '<table ' +
                'border="0" ' +
                'cellpadding="3" ' +
                'cellspacing="0" ' +
                'class="habit-table">';
            for (var i = 0; i < App.habits.length; i++) {
                var h = App.habits[i];
                html += '<tr>';
                html += '<td class="habit-name">';
                html += '<strong>' + h.name + '</strong><br>';
                html += '<button onclick="App.editHabit(\'' + h.id + '\')"><img src="img/edit.png" alt="Edit"/></button> ';
                html += '<button onclick="App.removeHabit(\'' + h.id + '\')"><img src="img/delete.png" alt="Del"/></button>';
                html += '</td>';
                for (var d = 0; d < 7; d++) {
                    var isDone = h.days[d] === 1;
                    var className = isDone
                        ? 'habit-marker habit-marker-done'
                        : 'habit-marker';
                    var cellClass = d === 0
                        ? "habit-cell habit-cell-first"
                        : "habit-cell";
                    html += '<td ' +
                        'class="' + cellClass + '" ' +
                        'onclick="App.toggleDay(\'' + h.id + '\', ' + d + ')">' +
                        '<div class="' + className + '"></div>' +
                        '</td>';
                }
                html += '</tr>';
            }
            html += '</table>';
        }
        html += '</div>';
        document.getElementById("fullscreen").innerHTML = html;
        document.getElementById('app-title').style.width =
            (window.innerWidth - 96).toString() + 'px';
    }
};

