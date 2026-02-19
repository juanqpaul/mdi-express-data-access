const express = require('express');
const app = express();
const port = 9400;

// 기본 웰컴 페이지
app.get('/', (req, res) => {
  res.send('<h1>Welcome to Express!</h1><p>서버가 정상적으로 실행 중입니다.</p>');
});

// 헬스체크 엔드포인트 (선택)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
