var app = angular.module("velvetApronApp", ["ngRoute"]);


app.config(function($routeProvider) {
    $routeProvider
    .when("/home", {
        templateUrl: "home.html",
        controller: "HomeController"
    })
    .when("/menu", {
        templateUrl: "food.html",
        controller: "MenuController"
    })
    .when("/contact", {
        templateUrl: "contact.html",
        controller: "OrderController"
    })
    .otherwise({
        redirectTo: "/home"
    });
});


app.service("MenuService", function($q, $timeout) {
    this.getMenuData = function() {
        var deferred = $q.defer();
        
       
        var mockMenuJson = [
            { id: 1, name: "Thalassery Chicken Biriyani", price: 190, rating: "★ 4.9", img: "https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2016/08/Thalaserry-Chicken-Biryani-02-1024x667.jpg?resize=1024%2C667" },
            { id: 2, name: "Arabian Chicken Mandhi", price: 280, rating: "★ 4.8", img: "https://t4.ftcdn.net/jpg/07/75/11/61/360_F_775116148_auR8R1TmdkuB3wKhCd1DRKrPDbebnVXN.jpg" },
            { id: 3, name: "Rumali Shawarma Roll", price: 120, rating: "★ 4.7", img: "https://images.jdmagicbox.com/quickquotes/listicle/listicle_1693378392559_qvoz6_6240x4160.jpg" },
            { id: 4, name: "Crispy Chicken Crunchy Burger", price: 150, rating: "★ 4.6", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=60" },
            { id: 5, name: "Club Sandwich with Fries", price: 130, rating: "★ 4.5", img: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400&auto=format&fit=crop&q=60" },
            { id: 6, name: "Steamed Veg Momos (6 Pcs)", price: 90, rating: "★ 4.6", img: "https://newhongkong.in/wp-content/uploads/2020/12/Easy-Steamed-Vegetable-Dumplings.jpeg" },
            { id: 7, name: "Classic Chicken Momos", price: 110, rating: "★ 4.8", img: "https://static.india.com/wp-content/uploads/2024/12/FEATURE-2024-12-15T174448.090.jpg?impolicy=Medium_Widthonly&w=350&h=263" },
            { id: 8, name: "Schezwan Fried Momos", price: 130, rating: "★ 4.9", img: "https://b.zmtcdn.com/data/dish_photos/d02/fdf434b17bec12c953c72d0be0726d02.jpg" }
        ];

        
        $timeout(function() {
            deferred.resolve(mockMenuJson);
        }, 200);

        return deferred.promise;
    };
});

app.controller("MainController", function($scope) {
   
});

app.controller("HomeController", function($scope) {
    $scope.welcomeMessage = "Satisify Your Midnight & Day Time Cravings!";
    $scope.description = "From sizzling hot plates of Mandhi and Biriyani to loaded Burgers, juicy Shawarmas, and authentic Momos—we have got your tastebuds completely covered.";
});

app.controller("MenuController", function($scope, MenuService) {
    $scope.foodItems = [];
    $scope.searchQuery = ""; 

    
    MenuService.getMenuData().then(function(response) {
        $scope.foodItems = response;
    });
});

app.controller("OrderController", function($scope) {
    $scope.orderSubmitted = false;
    
    
    $scope.customerName = "";
    $scope.customerAddress = "";
    $scope.selectedDish = "";

    $scope.submitOrder = function() {
        
        if ($scope.customerName !== "" && $scope.customerAddress !== "" && $scope.selectedDish !== "") {
            $scope.orderSubmitted = true;
            
            
            $scope.customerName = "";
            $scope.customerAddress = "";
            $scope.selectedDish = "";
            
            
            $scope.orderForm.$setPristine();
            $scope.orderForm.$setUntouched();
        }
    };
});