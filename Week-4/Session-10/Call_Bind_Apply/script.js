function add(a,b){
    var sum = a + b;
    console.log(sum);
    return sum;
}

function subtract(a,b){
    var final = a - b;
    console.log(final);
    return final;
}


function multiply(a,b){
    var final = a * b;
    console.log(final);
    return final;
}


function divide(a,b){
    var final = a / b;
    console.log(final);
    return final;
}


function square(a){
    var final = a * a;
    console.log(final);
    return final;
}


function cube(a){
    var final = a * a * a;
    console.log(final);
    return final;
}


function power(a,b){
    var final = Math.pow(a, b);
    console.log(final);
    return final;
}


const callMethod = {
    first_val: 10,
    second_val: 5,
    addAll: function () {
        return add(this.first_val,this.second_val);
    }
}



const applyMethod = {
    first_val: 10,
    second_val: 5,
    subtractAll: function () {
        return add(this.first_val,this.second_val);
    }
}

