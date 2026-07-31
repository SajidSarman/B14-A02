function topRatedRestaurant(restaurants) {
    if(Array.isArray(restaurants) === false || restaurants.length=== 0){
        return "Invalid"
    }

    let topRated = restaurants[0].rating;
    let topRest = restaurants[0].name;
    for(let i = 0; i < restaurants.length; i++){
        if(restaurants[i].rating > topRated){
            topRated = restaurants[i].rating;
            topRest = restaurants[i].name

        }
    }
    return topRest.toUpperCase();
}
const res = [{name:"KFC",rating:5.2},{name:"PizzaHut",rating:4.6}]
console.log(topRatedRestaurant(res));