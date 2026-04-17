var View = {
    HOMESCREEN_TRESHOLD_PX: 150,

    isHomescreen: function () {
        return window.innerHeight < View.HOMESCREEN_TRESHOLD_PX;
    },
    toHomescreen: function () {
        document.getElementById("fullscreen").innerHTML = "";
        document.getElementById("fullscreen").style.height = "0";
        document.getElementById("widget").style.height = "100%";
        HomescreenView.activate();
    },
    toFullscreen: function () {
        document.getElementById("widget").innerHTML = "";
        document.getElementById("fullscreen").style.height = "100%";
        document.getElementById("widget").style.height = "0";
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
