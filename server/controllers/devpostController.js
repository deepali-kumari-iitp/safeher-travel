const axios = require("axios");
const cheerio = require("cheerio");

exports.getHackathons = async (req, res) => {
  try {
    const response = await axios.get("https://devpost.com/hackathons");

    const $ = cheerio.load(response.data);

    const hackathons = [];

    // UPDATED SELECTOR
    $("div.challenge-listing").each((i, el) => {
      const title = $(el).find("h2").text().trim();

      const url = $(el).find("a").attr("href");

      const image = $(el).find("img").attr("src");

      const date = $(el).find(".submission-period").text().trim();

      if (title) {
        hackathons.push({
          title,
          url,
          image,
          date,
        });
      }
    });

    res.json(hackathons.slice(0, 10));
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Error fetching hackathons",
    });
  }
};
