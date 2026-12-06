function solution(order) {
    let [stack, sub_stack, storage] = [Array.from({length: order.length}, (_,i) => i + 1) ,[],[]];
    let idx = 0;
    
    for(let i = 0; i < order.length; i++){
        sub_stack.push(stack[i]);
        while(sub_stack.length > 0){
            if(sub_stack[sub_stack.length - 1] !== order[idx]) break;
            storage.push(sub_stack.pop());
            idx++;
        }
        
    }
    return storage.length;
}