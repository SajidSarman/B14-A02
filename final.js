//Problem-01: Match Winner
function matchWinner(teamAGoals, teamBGoals) {
    if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
        return "Invalid";
    }

    if (teamAGoals > teamBGoals) {
        return "Team A Won";
    }
    else if (teamAGoals < teamBGoals){
        return "Team B Won";

    }
    else{
        return "Draw";
    }
}

//Problem-02: Elevator Weight Safety Checker
function isElevatorSafe(weights) {
    if (Array.isArray(weights) === false){
        return "Invalid";
    }

    let sum =0;
    for(const weight of weights){
        sum = sum + weight;
    }
    if(sum <= 400){
        return true;
    }
    else{
        return false;
    }
    
}

//Problem-03: AI Token Cost Calculator
function calculateAiCost(tokensUsed) {
    if(typeof tokensUsed !== "number" || tokensUsed < 0) {
        return "Invalid";
    }

    const freeToken = 500;
    const extraTokenRate = 5;
    if(tokensUsed < freeToken){
        return 0;
    }
    else{
        let extraToken = (tokensUsed - freeToken) / 100
        let extraTokenFee = Math.floor(extraToken) * extraTokenRate;
        return extraTokenFee;
    }
}

//Problem-04: Top Rated Restaurant Finder
function topRatedRestaurant(restaurants) {
    if(Array.isArray(restaurants) === false || restaurants.length=== 0){
        return "Invalid";
    }

    let topRated = restaurants[0].rating;
    let topRest = restaurants[0].name;
    for(let i = 0; i < restaurants.length; i++){
        if(restaurants[i].rating > topRated){
            topRated = restaurants[i].rating;
            topRest = restaurants[i].name;

        }
    }
    return topRest.toUpperCase();
}

//Problem-05: Debugging Challenge - API Response Time Monitor
function averageResponseTime(times) {
    if (Array.isArray(times) === false) {
        return "Invalid";
    }

    if (times.length === 0) {
        return "Invalid";
    }

    for (const time of times){
        if(typeof time !== 'number'){
            return "Invalid";
        }
    }

    let total = 0;
    for (let i = 0; i < times.length; i++) {
        total = total + times[i];
    }

    return total / times.length;
}
