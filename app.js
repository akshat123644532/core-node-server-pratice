const http = require("http"); // Node.js ka built-in module server banane ke liye
const fs = require("fs"); // File create/read/write karne ke liye

// Ye function har request aane par chalega
const requestHandler = (req, res) => {

  // Browser ko bataya ki HTML response bhej rahe hain
  res.setHeader("Content-Type", "text/html");

  // Agar user home page "/" open kare
  if (req.url == "/") {

    // Browser ko HTML bhejna
    res.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Home Page</title>
      </head>
      <body>
        <h1>Hy Node.js</h1>

        <!-- Form banaya -->
        <form action="/product" method="POST">
          <input type="text" name="product">
          <button type="submit">Submit</button>
        </form>

      </body>
      </html>
    `);
  }

  // Agar form submit ho aur URL /product ho
  else if (req.url == "/product" && req.method == "POST") {

    let body = [];

    // Chunk me data receive hoga
    req.on("data", (chunk) => {
      body.push(chunk); // chunk array me store
      console.log(chunk);
    });

    // Jab pura data aa jaye
    req.on("end", () => {

      // Sare chunks ko jod diya
      const fullBody = Buffer.concat(body).toString();

      // File me save kar diya
      fs.writeFileSync("buy.txt", fullBody);

      // Redirect status code
      res.statusCode = 302;

      // Home page par bhej diya
      res.setHeader("Location", "/");

      // Response close
      res.end();
    });

    return; // Important: niche wala res.end na chale
  }

  // Har request ke end me response close
  res.end();
};

// Server create kiya
const server = http.createServer(requestHandler);

// Port number
const port = 3030;

// Server start
server.listen(port, () => {
  console.log(`server is running on ${port}`);
});