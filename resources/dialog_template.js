let dialog_main = dialog()
    .title("Confirm Action")
    .text("Are you sure you want to proceed?")
    .positiveButton("Yes", () => {
        log("User confirmed action");
        return true;
    })
    .negativeButton("No", () => {
        log("User cancelled action");
        return true;
    })
    .show();