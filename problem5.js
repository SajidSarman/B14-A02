function averageResponseTime(times) {
    if (Array.isArray(times) === false) {     //bug1 before (=) 
        return "Invalid";
    }

    if (times.length === 0) {                 //bug2 before (=)
        return "Invalid";
    }

    for (const time of times){                //added datatype check inside the array 
        if(typeof time !== 'number'){
            return "Invalid"
        }
    }

    let total = 0;
    for (let i = 0; i < times.length; i++) {  //bug3 before (i = 1) bug4 before (i<= time.length)
        total = total + times[i];             //bug5 before(time)
    }

    return total / times.length;              //bug6 before (times)
}

// const num = [120, 200, 150, 130]
// const num = []
// const num = [100, 100]
// const num = []
// const num = "logs"
// const num = [120, "200", 150]
const num = [120, "200", 150]

console.log(averageResponseTime(num))