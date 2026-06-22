const express = require('express');
const { authRouter } = require('./routes/auth');
const { usersRouter } = require('./routes/users');
const { teamsRouter } = require('./routes/teams');
const { authMiddleware } = require('./middleware/auth');

const app = express();
app.use(express.json());
app.use('/auth', authRouter);
app.use('/users', authMiddleware, usersRouter);
app.use('/teams', authMiddleware, teamsRouter);
app.use('/metrics', authMiddleware, require('./routes/metrics'));
app.use('/activity', authMiddleware, require('./routes/activity'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log('API running on port ' + PORT));
