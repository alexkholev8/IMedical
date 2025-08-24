/// <reference path="C:\Users\alex\Desktop\IMedical\IMedical\Scripts/angular.js" />

(function (angular) {
    'use strict';

    var mi = angular.module('proxies', []);

    mi.factory('lookupCust', lookupcustFactory)

    ///////////// JavaScript ///////////////

    function lookupcustFactory($log, $http, baseUrl) {

        function getCities() {
            return $http.get(baseUrl + 'api/lookupcust/getcities');
        }

        function getStatuses(self) {
            return $http.get(baseUrl + 'api/lookupcust/getstatuses');
        }

        return {
            getCities: getCities,
            getStatuses: getStatuses
        };
    }



})(angular);