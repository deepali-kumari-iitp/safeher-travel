const Travel = require("../models/Travel");

// create travel post
exports.createTravel = async (req, res) => {
  try {
    const { fromCity, toCity, event, travelDate, description } = req.body;

    const travel = await Travel.create({
      userId: req.user.id,
      fromCity,
      toCity,
      event,
      travelDate,
      description,
    });

    res.status(201).json({
      message: "Travel post created",
      travel,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating travel",
      error: error.message,
    });
  }
};

exports.getMatches = async (req, res) => {
  try {
    const { fromCity, toCity, travelDate } = req.body;

    // create date range (±2 days)
    const startDate = new Date(travelDate);
    startDate.setDate(startDate.getDate() - 2);

    const endDate = new Date(travelDate);
    endDate.setDate(endDate.getDate() + 2);

    const matches = await Travel.aggregate([
      {
        $match: {
          fromCity,
          toCity,
          travelDate: {
            $gte: startDate,
            $lte: endDate,
          },
          userId: { $ne: req.user.id } // exclude self
        }
      },
      {
        $group: {
          _id: "$userId",
          travel: { $first: "$$ROOT" }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      {
        $unwind: "$user"
      }
    ]);

    res.json({
      count: matches.length,
      matches,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error finding matches",
      error: error.message,
    });
  }
};