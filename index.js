import express from "express";
import bodyParser from "body-parser";
import twilio from "twilio";

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Salon details
const salonName = "Laredo Unisex Salon";
const phone = "(715) 702-8045";
const services = [
  "Haircuts",
  "Fades",
  "Color",
  "Highlights",
  "Beard trims",
  "Blowouts",
  "Kids cuts"
];

// Voice bot
app.post("/voice", (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();

  twiml.say(
    { voice: "Polly.Joanna" },
    `Thank you for calling ${salonName}. How can I help you today?`
  );

  twiml.redirect("/voice");

  res.type("text/xml");
  res.send(twiml.toString());
});

// SMS bot
app.post("/sms", (req, res) => {
  const incoming = req.body.Body.toLowerCase();
  let reply = "";

  if (incoming.includes("hours")) {
    reply = `${salonName} is open Monday through Saturday, 9 AM to 7 PM.`;
  } else if (incoming.includes("book") || incoming.includes("appointment")) {
    reply =
      "Sure! What day and time would you like to book your appointment?";
  } else if (incoming.includes("services")) {
    reply = `We offer: ${services.join(", ")}. What service are you interested in?`;
  } else if (incoming.includes("hola") || incoming.includes("español")) {
    reply =
      "¡Hola! Soy el asistente del salón. ¿En qué puedo ayudarte hoy?";
  } else {
    reply =
      "Thanks for messaging the salon! How can I help you today? You can ask about hours, services, or booking.";
  }

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(reply);

  res.type("text/xml");
  res.send(twiml.toString());
});

// Start server
app.listen(3000, () => console.log("Salon bot running"));
