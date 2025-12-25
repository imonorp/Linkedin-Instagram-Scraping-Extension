const cheerio = require("cheerio");

function scrapeLinkedIn(html) {
  const $ = cheerio.load(html);

  const name = $("h1").first().text().trim() || null;

  const headline =
    $(".text-body-medium").first().text().trim() || null;

  const location =
    $(".text-body-small.inline.t-black--light")
      .first()
      .text()
      .trim() || null;

  const about =
    $("#about")
      .next()
      .find("span")
      .text()
      .trim() || null;

  // ✅ FOLLOWER COUNT ONLY
  const followersText = $("span")
    .filter((i, el) =>
      $(el).text().toLowerCase().includes("followers")
    )
    .first()
    .text()
    .trim() || null;

  let followers = null;
  if (followersText) {
    const match = followersText.match(/([\d,.]+)/);
    followers = match
      ? parseInt(match[1].replace(/,/g, ""))
      : null;
  }

  return {
    name,
    headline,
    location,
    about,
    followers
  };
}

module.exports = scrapeLinkedIn;
