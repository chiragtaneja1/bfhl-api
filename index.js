const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const FULL_NAME = "chirag_taneja"; // lowercase
const DOB = "20102005"; // ddmmyyyy
const EMAIL = "chirag0403.be23@chitkara.edu.in";
const ROLL_NUMBER = "2310990403";

function alternateCaps(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result += i % 2 === 0 ? str[i].toUpperCase() : str[i].toLowerCase();
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];

    let sum = 0;
    let letters = "";

    data.forEach((item) => {
      const value = String(item);

      if (/^-?\d+$/.test(value)) {
        const num = parseInt(value);

        sum += num;

        if (num % 2 === 0) {
          even_numbers.push(value);
        } else {
          odd_numbers.push(value);
        }
      } else if (/^[a-zA-Z]+$/.test(value)) {
        alphabets.push(value.toUpperCase());

        letters += value;
      } else {
        special_characters.push(value);
      }
    });

    const reversed = letters.split("").reverse().join("");
    const concat_string = alternateCaps(reversed);

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string,
    });
  } catch (err) {
    res.status(500).json({
      is_success: false,
      message: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
