function solution(numbers) {
    const arr = numbers.map(String).sort((a, b) => {
        let ab = a + b;
        let ba = b + a;

        return ab > ba ? -1 : ab < ba ? 1 : 0
    });

    return arr[0] === '0' ? '0' : arr.join('');
}