function solution(price, money, count) {
    let num = 0; // 이용금액
    let sum = 0; // sum(num)
    for (let i = 1; i <= count; i++) {
        num = (price * i);
        sum += num
    }
    return money - sum < 0 ? sum - money : 0
}