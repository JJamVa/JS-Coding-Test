function solution(new_id) {
    let answer = new_id.toLowerCase().replace(/[^a-z0-9_.-]/g, '').replace(/\.{2,}/g, '.');
    
    if(answer[0] === '.') answer = answer.slice(1)
    if(answer.at(-1) === '.') answer = answer.slice(0, -1);
    if(answer.length === 0) answer += 'a'
    if(answer.length >= 16){
        answer = answer.slice(0,15);
        if(answer.at(-1) === '.') answer = answer.slice(0, -1);
    }
    if(answer.length <= 2){
        answer += answer.at(-1).repeat(3 - answer.length)
    }
    
    return answer;
}