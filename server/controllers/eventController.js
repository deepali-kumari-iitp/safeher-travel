const SerpApi = require("google-search-results-nodejs");

// 🔥 DIRECTLY PASTE YOUR REAL KEY HERE
const search = new SerpApi.GoogleSearch(
  "0dcba5fa6caae6a6013285f930c398513403037dadd94b53db7e46a9951a2253",
);
console.log("KEY =", process.env.SERP_API_KEY);
exports.searchEvents = async (req, res) => {
  try {
    const query = req.query.query;

    const params = {
      engine: "google_events",
      q: `${query} upcoming hackathon India`,
      hl: "en",
      gl: "in",
    };

    search.json(params, (data) => {
      console.log(data);

      const events = data.events_results || [];

      const formatted = events.map((event) => ({
        title: event.title || "Untitled Event",

        date: event.date?.start_date || event.date?.when || "Upcoming",

        address: event.address?.join(", ") || "India",
      }));

      res.json(formatted);
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching events",
      error: error.message,
    });
  }
};
