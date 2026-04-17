var UI = {
    hide: function (id) {
        var element = document.getElementById(id);
        if (element.className.indexOf("hidden") === -1)
            element.className = element.className + "hidden";
    },
    show: function (id) {
        var element = document.getElementById(id);
        element.className = element.className.replace("hidden", "");
    },
    hideAll: function (className) {
        var elements = document.getElementsByClassName(className);
        for (var i = 0; i < elements.length; i++) {
            var element = elements[i];
            if (element.className.indexOf("hidden") === -1)
                element.className = element.className + "hidden";
        }
    },
    switchRadio: function (radioId, elemNo) {
        var group = document.getElementById(radioId);
        for (var i = 0; i < group.children.length; i++) {
            var element = group.children[i];
            if (i === elemNo) {
                if (element.className.indexOf("ui-selected") === -1)
                    element.className = element.className + " ui-selected"
            } else {
                element.className = element.className.replace("ui-selected", "");
            }
        }
    }
}


function truncateString(str, lim) {
    if (!str || str.length < lim) {
        return str
    }
    return str.substr(0, lim) + "..."
}
