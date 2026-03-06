var Storage = {
    save: function (key, value) {
        widget.setPreferenceForKey(value, key);
    },
    load: function (key) {
        return widget.preferenceForKey(key);
    },
    loadOrDefault: function (key, defaultValue) {
        var current = Storage.load(key);
        if (current === undefined || current === null) {
            return defaultValue;
        } else {
            return current;
        }
    }
}


