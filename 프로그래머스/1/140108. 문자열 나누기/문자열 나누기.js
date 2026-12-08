function solution(s) {
    let answer = 0;
    let [left, right] = [[], []]
    left.push(s[0]);

    for(let i = 1; i < s.length; i++){
        if(left.length === 0) {
            left.push(s[i]);
            continue;
        }
        
        if(left[left.length - 1] === s[i]) left.push(s[i])
        else right.push(s[i])
        
        if(left.length === right.length){
            left.length = 0;
            right.length = 0;
            answer++;
        }
        
    }

    return left.length > 0 || right.length > 0 ? answer + 1 : answer;
}