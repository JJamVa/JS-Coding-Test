function solution(X, Y) {
    let [sorted_X, sorted_Y] = [X, Y].map(value =>
        value.split('').map(Number).sort((a, b) => a - b)
    );
    
    let [idx_x, idx_y] = [0,0];    
    let sum_arr = [];
    
    while(idx_x !== X.length && idx_y !== Y.length){
        if(sorted_X[idx_x] === sorted_Y[idx_y]){
            sum_arr.push(sorted_X[idx_x]);
            idx_x++;
            idx_y++;
        }else if(sorted_X[idx_x] < sorted_Y[idx_y]){
            idx_x++;
        }else if(sorted_X[idx_x] > sorted_Y[idx_y]){
            idx_y++;
        }
    }
    
    if(!sum_arr.length) return '-1';
    
    return sum_arr[sum_arr.length - 1] === 0 ? '0' : sum_arr.reverse().join('');
}