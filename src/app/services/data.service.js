angular.module('issueApp').service('DataService', function($http) {
    const API_URL = 'https://localhost:7200/api/IssueLog'; // Your .NET API endpoint

    this.getAll = function() {
        return $http.get(API_URL);
    };

    this.getById = function(id) {
        return $http.get(`${API_URL}/${id}`);
    };

    this.add = function(data) {
        return $http.post(API_URL, data);
    };

    this.update = function(id, data) {
        return $http.put(`${API_URL}/${id}`, data);
    };
});
