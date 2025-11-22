// Thêm logging chi tiết
const logRequest = (url, attempt = 1) => {
  console.log(`[${new Date().toISOString()}] Attempt ${attempt}: Calling ${url}`);
};

const logError = (error, url, attempt = 1) => {
  console.error(`[${new Date().toISOString()}] Attempt ${attempt} failed:`, {
    url,
    error: error.message,
    code: error.code,
    responseStatus: error.response?.status,
    responseData: error.response?.data
  });
};

// Sử dụng trong hàm
logRequest(url);
try {
  const response = await axiosInstance.get(url, { params });
  console.log(`[${new Date().toISOString()}] Request successful`);
  // ... xử lý response
} catch (error) {
  logError(error, url);
  throw error;
}
