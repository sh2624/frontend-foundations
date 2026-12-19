async function fetchUsers() {
  // API 요청
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) throw new Error("데이터를 가져오는 중에 오류가 발생했습니다.");

  const users = await response.json();
  return users;
}

function renderUsers(users) {
  // 화면 렌더링
  const userList = document.querySelector("#userList");
  userList.replaceChildren();

  for (let i = 0; i < users.length; i++) {
    const element = document.createElement("li");
    element.textContent = users[i].name;
    userList.append(element);
  }
}

function setupLoadEvent() {
  // 버튼 클릭 처리
  const button = document.querySelector("#loadBtn");
  const status = document.querySelector("#status");
  const userList = document.querySelector("#userList");

  button.addEventListener("click", async () => {
    status.textContent = "로딩 중...";
    userList.replaceChildren();
    button.disabled = true;

    try {
      const users = await fetchUsers();
      status.textContent = "";
      renderUsers(users);
    } catch (error) {
      status.textContent = `오류: ${error.message}`;
    } finally {
      button.disabled = false;
    }
  });
}

setupLoadEvent();
