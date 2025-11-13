import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;
axios.defaults.headers.common["X-User-ID"] = "9446912a-3a90-4dc9-b277-80c7480a27a7";

export default axios;
