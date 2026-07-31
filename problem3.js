function calculateAiCost(tokensUsed) {
    if(typeof tokensUsed !== "number" || tokensUsed < 0) {
        return "Invalid"
    }

    const freeToken = 500;
    const extraTokenRate = 5;
    if(tokensUsed < freeToken){
        return 0;
    }
    else{
        let extraToken = (tokensUsed - freeToken) / 100
        let extraTokenFee = Math.floor(extraToken) * extraTokenRate;
        return extraTokenFee
    }
}

console.log(calculateAiCost([500]));