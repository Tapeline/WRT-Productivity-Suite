var DataStore = {
    getMeals: function () {
        var rawData = Storage.loadOrDefault("meals_list", "");
        if (rawData === "" || rawData === undefined || rawData === null) {
            return [];
        }
        var mealsList = rawData.split(";");
        var result = [];
        for (var i = 0; i < mealsList.length; i++) {
            if (mealsList[i].length === 0) continue;
            result.push(parseInt(mealsList[i].toString()));
        }
        return result;
    },

    saveMeals: function (meals) {
        var serialized = [];
        for (var i = 0; i < meals.length; i++) {
            serialized.push(meals.toString());
        }
        Storage.save("meals_list", serialized.join(";;"));
    },

    getCurrentLimit: function () {
        return parseInt(Storage.loadOrDefault("current_limit", "1800"));
    },

    setCurrentLimit: function (currentLimit) {
        Storage.save("current_limit", currentLimit.toString());
    }
};

var App = {
    init: function () {
    },

    getRemaining: function () {
        var spent = DataStore.getMeals();
        var total = DataStore.getCurrentLimit();
        for (var i = 0; i < spent.length; i++) {
            total = total - spent[i];
        }
        return total;
    },

    addMeal: function () {
        View.transition(function () {
            View.hideAllToplevel();
            View.show(document.getElementById("add-meal-dialog"));
        });
    },

    addMealConfirm: function () {
        try {
            var mealValue =
                parseInt(document.getElementById("meal-cal-input").value);
        } catch (e) {
            alert("Invalid value");
            return;
        }
        document.getElementById("meal-cal-input").value = "";
        var meals = DataStore.getMeals();
        meals.push(mealValue);
        DataStore.saveMeals(meals);
        View.transition(function () {
            View.hideAllToplevel();
            View.show(document.getElementById("fullscreen"));
            FullscreenView.activate();
        });
    },

    resetDay: function () {
        if (confirm("Are you sure you want to reset the counter?")) {
            DataStore.saveMeals([]);
            FullscreenView.render();
        }
    },

    backToMain: function () {
        document.getElementById("meal-cal-input").value = "";
        View.hideAllToplevel();
        View.transition(function () {
            View.show(document.getElementById("fullscreen"));
        });
    }
};