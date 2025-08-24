/// <reference path="C:\Users\alex\Desktop\IMedical\IMedical\Scripts/angular.js" />
/// <reference path="C:\Users\alex\Desktop\IMedical\IMedical\proxies.js" />

(function (angular) {
    'use strict';

    var mi = angular.module('controllers', []);

    mi.controller('MainCtrl', MainCtrl)

    ///////////// JavaScript ///////////////

    function MainCtrl(lookupCust) {
        var self = this;
        self.cities = [];
        self.statuses = [];

        self.getStatuses = function () {
            lookupCust.getStatuses(self)
                .then(function (res) {
                    self.statuses = res.data;
                });
        }

        self.getCities = function () {
            lookupCust.getCities()
                      .then(function (res) {
                          self.cities = res.data;
                       });
        }
    }


})(angular);