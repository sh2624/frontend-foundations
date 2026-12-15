// 실패할 수 있는 함수
function delayedDouble(number, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (number >= 0) resolve(number * 2);
      else reject(new Error("음수는 허용되지 않습니다."));
    }, delay);
  });
}

delayedDouble(5, 1000)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error.message);
  });

delayedDouble(-3, 1000)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error.message);
  });

// 오류가 발생해도 프로그램 흐름 유지하기
async function calculate() {
  try {
    const first = await delayedDouble(5, 1000);
    const second = await delayedDouble(-3, 1000);
    console.log(first + second);
  } catch (error) {
    console.log(error.message);
  }

  console.log("계산 종료");
}

calculate();
console.log("함수 호출 완료");

// 로딩 상태 관리
async function calculateWithLoading(number) {
  console.log("로딩 시작");
  try {
    const result = await delayedDouble(number, 1000);
    console.log(`계산 결과: ${result}`);
  } catch (error) {
    console.log(`오류: ${error.message}`);
  } finally {
    console.log("로딩 종료");
  }
}

calculateWithLoading(5);
calculateWithLoading(-3);

// 종합 실습
function fetchRestaurant(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const restaurants = [
        { id: 1, name: "서울김밥", rating: 4.5 },
        { id: 2, name: "도쿄라멘", rating: 4.8 },
        { id: 3, name: "서울파스타", rating: 4.6 },
      ];

      const restaurant = restaurants.find((r) => r.id === id);

      if (restaurant) {
        resolve(restaurant);
      } else {
        reject(new Error("식당을 찾을 수 없습니다."));
      }
    }, 500);
  });
}

async function loadRestaurant(id) {
  console.log("조회 시작");
  try {
    const result = await fetchRestaurant(id);
    console.log(`식당: ${result.name} (평점: ${result.rating})`);
  } catch (error) {
    console.log(`오류: ${error.message}`);
  } finally {
    console.log("조회 종료");
  }
}

loadRestaurant(2);
loadRestaurant(99);
