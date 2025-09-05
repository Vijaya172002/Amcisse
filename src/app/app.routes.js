angular.module('issueApp').config(function($routeProvider) {
    $routeProvider
        .when('/list', {
            templateUrl: 'app/components/issue-log-list/issue-log-list.template.html',
            controller: 'IssueLogListController'
        })
        .when('/add', {
            templateUrl: 'app/components/issue-log-form/issue-log-form.template.html',
            controller: 'IssueLogFormController'
        })
        .when('/edit/:id', {
            templateUrl: 'app/components/issue-log-form/issue-log-form.template.html',
            controller: 'IssueLogFormController'
        })
        .otherwise({
            redirectTo: '/list'
        });
});



