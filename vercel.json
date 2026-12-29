const { start } = require("../backend/server");

let appPromise;

module.exports = async (req, res) => {
  try {
    if (!appPromise) {
      appPromise = start(true);
    }

    const app = await appPromise;
    return app(req, res);
  } catch (error) {
    appPromise = null;
    console.error("Backend error:", error.name);
    res.status(500).json({
      message: "Server connection failed"
    });
  }
};