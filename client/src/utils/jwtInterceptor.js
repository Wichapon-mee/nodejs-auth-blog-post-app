import axios from "axios";

function jwtInterceptor() {
  axios.interceptors.request.use((req) => {
    // 🐨 Todo: Exercise #6
    const hastoken = Boolean(window.localStorage.getItem("token"));
    if (hastoken) {
      req.headers ={
      ...req.headers, 
      Authorization: `Bearer ${window.localStorage.getItem("token")}`};
    }
    return req;
  });

  axios.interceptors.response.use(
    (req) => {
      return req;
    },
    (error) => {
      // 🐨 Todo: Exercise #6
      if(
        error.response.status === 401 &&
        error.response.data.message === "Unauthorized"
      ) {
        window.localStorage.removeItem("token");
        window.location.href = "/login";
      }

      return Promise.reject(error);
    }
  );
}

export default jwtInterceptor;
