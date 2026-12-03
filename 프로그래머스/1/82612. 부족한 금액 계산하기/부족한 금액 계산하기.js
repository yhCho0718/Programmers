function solution(price, money, count) {
    let num = 0; // 이용금액
    let sum = 0; // sum(num)
    for (let i = 1; i <= count; i++) {
        num = (price * i);
        console.log("i: ", i);
        console.log("price: ", price);
        console.log("이용금액: ", num);
        console.log("===================");
        sum += num
    }
    console.log(sum)
    return money - sum < 0 ? sum - money : 0
}