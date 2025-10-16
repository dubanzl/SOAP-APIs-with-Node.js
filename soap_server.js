const http = require('http');
const fs = require('fs');
const soap = require('soap');

// Load the WSDL file
const xml = fs.readFileSync('./weatherService.wsdl', 'utf8');

// Define the service implementation
const service = {
  WeatherService: {
    WeatherPort: {
      GetWeather(args) {
        const location = args.location;
        const temperature = '25°C';
        const description = 'Sunny';

        return {
          temperature,
          description
        };
      }
    }
  }
};

// Create an HTTP server
const server = http.createServer(function (req, res) {
  res.end('SOAP server is running...');
});

// Start listening on port 8000
server.listen(8000, function () {
  console.log('🚀 Server running at http://localhost:8000/weather?wsdl');
});

// Attach SOAP service to the HTTP server
soap.listen(server, '/weather', service, xml);
