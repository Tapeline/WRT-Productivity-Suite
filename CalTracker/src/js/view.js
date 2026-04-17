var View = {
    HOMESCREEN_TRESHOLD_PX: 150,

    isHomescreen: function () {
        return window.innerHeight < View.HOMESCREEN_TRESHOLD_PX;
    },
    toHomescreen: function () {
        View.hideAllToplevel();
        View.show(document.getElementById("widget"));
        HomescreenView.activate();
    },
    toFullscreen: function () {
        View.hideAllToplevel();
        View.show(document.getElementById("fullscreen"));
        FullscreenView.activate();
    },
    applyScreenMode: function () {
        if (View.isHomescreen()) {
            View.toHomescreen();
            document.styleSheets[0].disabled = true;
            document.styleSheets[1].disabled = false;
        } else {
            View.toFullscreen();
            document.styleSheets[0].disabled = false;
            document.styleSheets[1].disabled = true;
        }
    },
    hideAllToplevel: function () {
        for (var i = 0; i < document.body.children.length; i++) {
            var child = document.body.children[i];
            View.hide(child);
        }
    },
    hide: function (element) {
        if (!element) return;
        var regex = /(^|\s)hidden(\s|$)/;
        if (!regex.test(element.className)) {
            element.className += (element.className ? " " : "") + "hidden";
        }
    },
    show: function (element) {
        if (!element) return;
        var regex = /(^|\s)hidden(\s|$)/g;
        element.className = element.className.replace(regex, " ").replace(/^\s+|\s+$/g, "");
    },
    transition: function (f) {
        widget.prepareForTransition("fade");
        f();
        widget.performTransition();
    }
}
