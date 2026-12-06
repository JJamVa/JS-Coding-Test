function solution(ingredient) {
    let answer = 0;
    let stack = [];
    
    for(let i of ingredient){
        stack.push(i)
        if(stack.at(-1) === 1 &&stack.at(-2) === 3 && stack.at(-3) === 2 && stack.at(-4) === 1){
            stack.pop();
            stack.pop();
            stack.pop();
            stack.pop();
            answer++
        }
    }
    
    return answer;
}