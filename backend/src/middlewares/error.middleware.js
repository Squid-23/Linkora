export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.originalUrl} tidak ditemukan.`,
  });
};

export const errorHandler = (error, req, res, next) => {
  console.error("API Error:", error.message);

  res.status(500).json({
    success: false,
    message: "Terjadi kesalahan pada server. Silakan coba lagi.",
  });
};
