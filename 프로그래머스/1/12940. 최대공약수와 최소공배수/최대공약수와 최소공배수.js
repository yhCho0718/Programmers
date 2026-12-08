function solution(n, m) {
    let answer = [];
    let gcd = 0;
    let lcm = 0;
    for (let i = Math.min(n, m); i >= 1; i--) {
        if ((n % i === 0) && (m % i === 0)) {
            gcd = i
            break;
        }
    }
    lcm = (n * m) / gcd;
    return [gcd, lcm];
}