function solution(keymap, targets) {
    let answer = [];
    
    for(let word of targets){
        let spelling = word.split("");
        let idx_arr = [];
        for(let i = 0; i < spelling.length; i++){
            let char_arr = [];
            for(let j = 0; j < keymap.length; j++){
                if(keymap[j].includes(spelling[i])){
                    let idx = keymap[j].indexOf(spelling[i]);
                    idx !== -1 ? char_arr.push(idx) : null
                }
            }
            idx_arr.push(Math.min(...char_arr) + 1)
        }
        answer.push(idx_arr.reduce((a,b) => a + b, 0))
    }
    
    
    return answer.map((e) => e === Infinity ? -1 : e);
}