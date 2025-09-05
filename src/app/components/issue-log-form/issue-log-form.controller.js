angular.module('issueApp').controller('FormController', function($scope, $routeParams, DataService, $location) {
    $scope.issue = {};
    $scope.isEdit = !!$routeParams.id;

    // Dropdown common data (could be loaded via API)
    $scope.regions = ['North', 'South', 'East', 'West'];
    $scope.districts = ['District 1', 'District 2', 'District 3'];
    $scope.siteNames = ['Site A', 'Site B'];
    $scope.operations = ['Packing', 'Loading', 'Inventory'];
    $scope.specificErrors = ['Error 1', 'Error 2'];
    $scope.actions = ['Investigate', 'Resolve', 'Escalate'];

    // Load data for edit
    if ($scope.isEdit) {
        DataService.getById($routeParams.id).then(function(response) {
            $scope.issue = response.data;
        });
    }

    $scope.saveIssue = function() {
        if ($scope.isEdit) {
            DataService.update($routeParams.id, $scope.issue).then(function() {
                $location.path('/list');
            });
        } else {
            DataService.add($scope.issue).then(function() {
                $location.path('/list');
            });
        }
    };
});
