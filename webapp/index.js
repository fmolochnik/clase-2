sap.ui.define([
    "sap/ui/core/mvc/XMLView"
], async function (XMLView){
    "use strict";
    jQuery.sap.includeStyleSheet("css/style.css");

    let oView = await XMLView.create({
        viewName: "clase-2.view.App"
    });
    oView.setModel(new sap.ui.model.resource.ResourceModel({
        bundleName:"clase-2.i18n.i18n"
    }), "i18n");
    oView.placeAt("content");
});