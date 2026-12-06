function solution(lottos, win_nums) {
    let zero_num = 0;
    let rank_point = 0;
    
    for(let i = 0; i < lottos.length; i++){
        if(lottos[i] === 0) {
            zero_num++;
            continue;
        }
        if(win_nums.includes(lottos[i])) rank_point++;
    }
    
    return [Math.min(6, 7 - rank_point - zero_num), Math.min(6, 7 - rank_point)]
}