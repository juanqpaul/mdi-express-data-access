
// app.js

const express = require('express');
const app = express();
const port = 9301;

app.use(express.json());

// 헬스체크
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// 통합 라우트 연결
const apiRouter = require('./routes/api');
app.use('/', apiRouter);

app.listen(port, () => {
  console.log(`REST API server running at http://localhost:${port}`);
});
