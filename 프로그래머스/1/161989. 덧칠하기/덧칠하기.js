function solution(n, m, section) {
    let arr = Array.from({length: n},(i,j) => section.includes(j + 1) ? false : true);
    let answer = 0;
    
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === false){
            for(let j = 0; j < m; j++){
                arr[i + j] = true;
            }
            answer++;
        }
    }
        
    return answer;
}