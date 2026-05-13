const chatForm = document.querySelector('.chat-form');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('.chat-messages');

function createMessage(content, sender) {
  const message = document.createElement('div');
  message.className = `chat-message ${sender}`;
  message.innerHTML = `<p>${content}</p>`;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(text) {
  const input = text.trim().toLowerCase();

  const carResponses = {
    'aston martin': 'Aston Martin DB11: a handcrafted grand tourer with a V12 engine, elegant leather interior, and effortless highway comfort.',
    'audi': 'Audi RS 7: quattro all-wheel drive with a twin-turbo V8, adaptive air suspension, and a luxurious modern cockpit.',
    'blackwing': 'Cadillac Blackwing: a performance sedan with a twin-turbo V8, magnetic ride control, and a driver-focused luxury cabin.',
    'bmw': 'BMW M4: a high-performance coupe with a powerful inline-six, sports exhaust, and sharp handling for spirited driving.',
    'escalade': 'Cadillac Escalade: a premium SUV with spacious seating, advanced entertainment, and commanding road presence.',
    'camaro': 'Chevrolet Camaro: a bold muscle car with aggressive styling, strong V8 performance, and a connected driver experience.',
    'tahoe': 'Chevrolet Tahoe: a large luxury SUV with room for the whole group, towing capability, and premium comfort features.',
    'challenger': 'Dodge Challenger: classic American muscle with strong acceleration, wide-body attitude, and a modern performance setup.',
    'charger': 'Dodge Charger GT: a sporty four-door muscle car with responsive handling and a smooth high-performance ride.',
    'wrangler': 'Jeep Wrangler: rugged off-road capability with removable panels, dependable 4x4 traction, and outdoor adventure style.',
    'koenigsegg': 'Koenigsegg Hypercar: extreme performance with cutting-edge aerodynamics, lightweight carbon structure, and insane speed.',
    'urus': 'Lamborghini Urus: a luxury super SUV with exotic styling, twin-turbo V8 power, and premium on-road comfort.',
    'huracan': 'Lamborghini Huracán: a dramatic Italian supercar with naturally aspirated V10 power and sharp aerodynamic lines.',
    'maybach': 'Mercedes-Maybach S-Class: an ultra-luxury sedan with executive rear comfort, exquisite finishes, and whisper-quiet refinement.',
    'p1': 'McLaren P1: a hybrid hypercar with advanced aerodynamics, electric boost, and exceptional track-capable performance.',
    'c63': 'Mercedes-AMG C63: a handcrafted performance sedan with an AMG V8, dynamic drive modes, and refined interior tech.',
    'g63': 'Mercedes-AMG G63: an iconic luxury SUV with brute V8 power, deluxe cabin features, and unmatched presence on any road.',
    'mustang': 'Ford Mustang GT: classic muscle with modern tech, a robust V8 engine, and engaging driver dynamics.',
    'porsche': 'Porsche 911 Carrera: a legendary sports car with precise handling, rear-engine balance, and premium German craftsmanship.',
    'ram': 'Ram 1500 Limited: a premium pickup with a smooth ride, powerful towing capability, and a tech-forward luxury cabin.',
    'range rover': 'Range Rover Autobiography: luxury SUV refinement with premium leather, advanced terrain systems, and elegant British design.'
  };

  for (const key in carResponses) {
    if (input.includes(key)) {
      return carResponses[key];
    }
  }

  if (/hello|hi|hey|greetings/.test(input)) {
    return 'Hello! I am your Elite Drive assistant. Ask me about available vehicles, booking details, or features in the fleet.';
  }

  if (/available|fleet|cars|stock/.test(input)) {
    return 'Our available fleet includes supercars, luxury sedans, SUVs, and performance vehicles. Ask me about a specific model like "Porsche 911" or "Range Rover."';
  }

  if (/rent|reserve|booking|book/.test(input)) {
    return 'To reserve a vehicle, choose your desired model, pickup and dropoff dates in the form, and we will contact you to confirm availability and pricing.';
  }

  if (/price|cost|rate/.test(input)) {
    return 'Rental pricing varies by vehicle and duration. We offer tailored quotes depending on your trip length and preferred model.';
  }

  if (/feature|detail|spec|specs/.test(input)) {
    return 'Each vehicle includes premium features such as leather interiors, advanced driver assistance, performance tuning, and luxury cabin technology.';
  }

  return 'I can help with the fleet, booking process, or model details. Try asking about a specific car or how to reserve your ride.';
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const messageText = chatInput.value.trim();
  if (!messageText) return;

  createMessage(messageText, 'user');
  chatInput.value = '';

  setTimeout(() => {
    const reply = getBotReply(messageText);
    createMessage(reply, 'bot');
  }, 500);
});

chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    chatForm.dispatchEvent(new Event('submit', { cancelable: true }));
  }
});
