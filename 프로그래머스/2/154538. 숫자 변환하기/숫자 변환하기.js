function solution(x, y, n) {
    let answer = 0;
    let dp = Array(y + 1).fill(Infinity);
    dp[x] = 0;
    
    for(let i = x; i < y + 1; i++){
        if(dp[i] === Infinity) continue
        if (i + n <= y) dp[i + n] = Math.min(dp[i + n], dp[i] + 1);
        if (i * 2 <= y) dp[i * 2] = Math.min(dp[i * 2], dp[i] + 1);
        if (i * 3 <= y) dp[i * 3] = Math.min(dp[i * 3], dp[i] + 1);
    }
    // console.log(dp)
    
    return dp[y] === Infinity ? -1 : dp[y];
}