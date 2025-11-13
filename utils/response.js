// utils/response.js
export const success = (res, payload = {}, status = 200) => {
  return res.status(status).json({ success: true, ...payload });
};

export const fail = (res, message = 'Error', status = 400) => {
  return res.status(status).json({ success: false, error: { message } });
};
