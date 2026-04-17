function cleanInput(str) {
    if (!str) return "";
    return str.replace(/\|/g, "-").replace(/;;/g, "-").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

var DataStore = {
    getHabits: function () {
        var rawData = Storage.loadOrDefault("habits_data", "");
        if (rawData === "" || rawData === undefined || rawData === null) {
            return [];
        }

        var habitsList = rawData.split(";;");
        var result = [];

        for (var i = 0; i < habitsList.length; i++) {
            if (habitsList[i].length === 0) continue;

            var parts = habitsList[i].split("|");
            var id = parts[0];
            var name = parts[1];
            var daysStr = parts[2] ? parts[2].split(",") :["0","0","0","0","0","0","0"];

            var days =[];
            for (var j = 0; j < 7; j++) {
                days.push(daysStr[j] === "1" ? 1 : 0);
            }

            result.push({ id: id, name: name, days: days });
        }
        return result;
    },

    saveHabits: function (habits) {
        var serialized =[];
        for (var i = 0; i < habits.length; i++) {
            var h = habits[i];
            var daysStr = h.days.join(",");
            serialized.push(h.id + "|" + h.name + "|" + daysStr);
        }
        Storage.save("habits_data", serialized.join(";;"));
    }
};

var App = {
    habits:[],

    init: function () {
        App.habits = DataStore.getHabits();
    },

    addHabit: function () {
        var name = prompt("Enter new habit:", "");
        if (name) {
            var id = new Date().getTime().toString();
            App.habits.push({ id: id, name: cleanInput(name), days: [0,0,0,0,0,0,0] });
            DataStore.saveHabits(App.habits);
            FullscreenView.render();
        }
    },

    editHabit: function (id) {
        for (var i = 0; i < App.habits.length; i++) {
            if (App.habits[i].id === id) {
                var newName = prompt("Edit habit name:", App.habits[i].name);
                if (newName) {
                    App.habits[i].name = cleanInput(newName);
                    DataStore.saveHabits(App.habits);
                    FullscreenView.render();
                }
                break;
            }
        }
    },

    removeHabit: function (id) {
        if (confirm("Remove this habit?")) {
            var newHabits =[];
            for (var i = 0; i < App.habits.length; i++) {
                if (App.habits[i].id !== id) {
                    newHabits.push(App.habits[i]);
                }
            }
            App.habits = newHabits;
            DataStore.saveHabits(App.habits);
            FullscreenView.render();
        }
    },

    toggleDay: function (id, dayIndex) {
        for (var i = 0; i < App.habits.length; i++) {
            if (App.habits[i].id === id) {
                App.habits[i].days[dayIndex] = App.habits[i].days[dayIndex] === 1 ? 0 : 1;
                DataStore.saveHabits(App.habits);
                FullscreenView.render();
                break;
            }
        }
    },

    nextDay: function () {
        if (App.habits.length > 0 && confirm("Start a new day? This will shift history back by one day.")) {
            for (var i = 0; i < App.habits.length; i++) {
                App.habits[i].days.shift();
                App.habits[i].days.push(0);
            }
            DataStore.saveHabits(App.habits);
            FullscreenView.render();
        }
    }
};