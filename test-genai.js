import handler from './api/genai.js';

const req = {
  method: 'POST',
  headers: {
    'x-forwarded-for': '127.0.0.1',
    'user-agent': 'test-agent'
  },
  body: {
    input: 'Hello'
  }
};

const res = {
  status: function(code) {
    this.statusCode = code;
    return this;
  },
  json: function(data) {
    console.log(this.statusCode, data);
  }
};

handler(req, res).catch(console.error);
