function isElevatorSafe(weights) {
    // if (typeof weights !== "object"){
    if (Array.isArray(weights) === false){
        return "Invalid"
    }

    let sum =0;
    for(const weight of weights){
        sum = sum + weight;
    }
    // console.log(sum)
    if(sum <= 400){
        return true;
    }
    else{
        return false;
    }
    
}

const test = [90, 100, 95, 120]

console.log(isElevatorSafe(test));