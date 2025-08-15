sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    return Controller.extend("clase-2.controller.App",{
        onInit: function () {
        },
        onClick: function () {
            MessageToast.show(this.getView().getModel("i18n").getResourceBundle().getText("name"));
        },
    });
});