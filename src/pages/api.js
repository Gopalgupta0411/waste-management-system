export const loginUser = async (data) => {
  const response = await fetch("http://localhost:50021/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const registerUser = async (data) => {
  const response = await fetch("http://localhost:50021/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};
