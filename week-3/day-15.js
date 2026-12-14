// 직접 비동기 함수 작성하기
function delayedGreeting(name, delay) {
  setTimeout(() => {
    console.log(`안녕하세요, ${name}님!`);
  }, delay);
}

delayedGreeting("민수", 1000);
console.log("함수 호출 완료");

// Promise 직접 작성하기
function delayedDouble(number, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(number * 2);
    }, delay);
  });
}

delayedDouble(5, 1000).then((result) => {
  console.log(result);
});

console.log("계산 요청 완료");

// async/await로 계산하기
function delayedDouble(number, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(number * 2);
    }, delay);
  });
}

async function calculate() {
  const first = await delayedDouble(5, 1000);
  const second = await delayedDouble(first, 1000);
  console.log(second);
}

calculate();
console.log("시작");

// Promise 직접 구현 (복습)
function delayedAdd(a, b, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(a + b);
    }, delay);
  });
}

async function calculate() {
  const first = await delayedAdd(3, 4, 1000);
  const second = await delayedAdd(first, 5, 1000);

  console.log(second);
}

calculate();
console.log("계산 시작");
