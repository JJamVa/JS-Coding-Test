function solution(storey) {
    let answer = 0;
    let idx = 1;
    
    while(storey > 0){
        let current = storey % 10;
        storey = current > 5 || (current === 5 && Math.floor(storey / 10) % 10 >= 5) ? Math.floor(storey / 10) + 1 : Math.floor(storey / 10)
        answer += current > 5 ? 10 - current : current;
        idx++
    }
    
    return answer;
}