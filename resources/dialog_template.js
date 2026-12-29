let dialog_main = dialog()
    .title("")
    .text("")
    .positiveButton("Yes", () => {
        log("User confirmed action");
        return true;
    })
    .negativeButton("No", () => {
        log("User cancelled action");
        return true;
    })
    .show();