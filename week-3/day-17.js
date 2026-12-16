// 실제 API 호출하기
async function fetchUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) throw new Error(`HTTP 오류: ${response.status}`);

  const users = await response.json();

  return users;
}

function setupLoadEvent() {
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

// API 데이터를 실제 화면에 표시하기
function renderUsers(users) {
  const userList = document.querySelector("#userList");
  userList.replaceChildren();

  for (let i = 0; i < users.length; i++) {
    const element = document.createElement("li");
    element.textContent = users[i].name;
    userList.append(element);
  }
}
