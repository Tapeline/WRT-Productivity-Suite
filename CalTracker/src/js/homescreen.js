var HomescreenView = {
    activate: function () {
        App.init();
        HomescreenView.render();
    },

    render: function () {
        var limit = DataStore.getCurrentLimit();
        var remaining = App.getRemaining();
        var spent = limit - remaining;
        document.getElementById("widget-main-counter").innerHTML
            = remaining.toString();
        document.getElementById("widget-spent-counter").innerHTML
            = spent.toString() + " kCal";
        document.getElementById("widget-total-counter").innerHTML
            = limit.toString() + " kCal";
    }
};