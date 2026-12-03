function solution(number, limit, power) {
    let arr = Array.from({length: number}, (i,j) => j + 1);
    let divisor = [];
    
    for(let i of arr){
        let count = 0;
        for(let j = 1; j <= i; j++){
            if(i % j === 0) count++;
        }
        divisor.push(count)
    }
    
    return divisor.map((e,i) => {
        if(e <= limit) return e;
        else return power;
    }).reduce((a,b) => a + b,0)
}