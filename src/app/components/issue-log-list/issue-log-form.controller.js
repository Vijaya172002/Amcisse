angular.module('issueApp').controller('ListController', function($scope, DataService, $location) {
    $scope.issues = [];

    DataService.getAll().then(function(response) {
        $scope.issues = response.data;
    });

    $scope.addIssue = function() {
        $location.path('/add');
    };

    $scope.editIssue = function(id) {
        $location.path('/edit/' + id);
    };
});
