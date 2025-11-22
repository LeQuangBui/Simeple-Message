const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const threadRoutes = require('./routes/threadRoutes');
const messageRoutes = require('./routes/messageRoutes');

const app = express();

// database
const dbURI = '{PUT YOUR DATABASE URI HERE}'
mongoose.connect(dbURI)
  .then((result) => { app.listen(3000) })
  .catch((err) => { console.log(err) });

app.use(session({
   secret: 'sample-secret',
   resave: false,
   saveUninitialized: false,
   cookie: {secure: false, maxAge:900000}
}));

// viewengine
app.set('view engine', 'ejs')

// translate data sent from views
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

app.use(function(req, res, next){
    res.locals.session = req.session;
    next();
});

app.use('/threads', threadRoutes);
app.use('/messages', messageRoutes);
app.use('/users', userRoutes);
app.use('/auth', authRoutes);