var HomescreenView = {
    activate: function () {
        App.init();
        HomescreenView.render();
    },

    render: function () {
        var html = "";
        if (App.habits.length === 0) {
            html += '<span>No habits tracking. Open app to add.</span>';
        } else {
            html += '<table ' +
                'class="mini-habit-table"' +
                'width="100%" ' +
                'cellspacing="0" ' +
                'cellpadding="0" ' +
                'border="0" ' +
                '>';
            for (var i = 0; i < App.habits.length; i++) {
                var habit = App.habits[i];
                html += '<tr>';
                html += '<td class="mini-habit-name">' + habit.name + '</td>';
                for (var day = 0; day < 7; day++) {
                    var isDone = habit.days[day] === 1;
                    var className = isDone
                        ? 'mini-habit-marker mini-habit-marker-done'
                        : 'mini-habit-marker';
                    html += '<td class="mini-habit-cell">' +
                        '<div class="' + className + '"></div>' +
                        '</td>';
                }
                html += '</tr>';
            }
            html += '</table>';
        }
        document.getElementById("widget").innerHTML = html;
    }
};