var View = {
    HOMESCREEN_TRESHOLD_PX: 150,

    isHomescreen: function () {
        return window.innerHeight < View.HOMESCREEN_TRESHOLD_PX;
    },
    toHomescreen: function () {
        UI.hide("fullscreen");
        UI.show("widget");
        HomescreenView.activate();
    },
    toFullscreen: function () {
        UI.hide("widget");
        UI.show("fullscreen");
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
    }
}

