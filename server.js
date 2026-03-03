const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');

dotenv.config();

app = express();
PORT = process.env.PORT || 8000;

if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
};

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    proxy: process.env.NODE_ENV === 'production',   
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000               
    }
}));

// Routes
app.use('/', require('./routes/pages'));
app.use('/', require('./routes/generateQuiz'));

app.use('/login', require('./routes/login'));
app.use('/send-otp', require('./routes/sendOTP'));
app.use('/signup', require('./routes/signup'));
app.use('/auth', require('./routes/googleAuth'));

app.use('/createNotebook', require('./routes/createNotebook'));
app.use('/notebook', require('./routes/notebook'));
app.use('/source', require('./routes/source'));
app.use('/url', require('./routes/url'));
app.use('/getAIResponse', require('./routes/query'));

app.use("/getAllDocSummary", require('./routes/getallDocSummary')); 

app.listen(PORT, () => {
    console.log(`Server running on http${process.env.NODE_ENV==='production'?'s':''}://localhost:${PORT}`);
});