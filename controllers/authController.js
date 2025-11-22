const User = require('../models/users');

const auth_post = (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    User.findOne({username: username})
     .then((result) => {
        if (result.password !== password) {
            req.session.currentUser = null;
            res.render('auth/signin', {title: 'User Signin', err: 'Signin Unsuccessful! Try again!'})
        } else {
            req.session.currentUser = result;
            res.redirect('threads');
        }
     })
     .catch((err) => {
        req.session.currentUser = null;
        res.render('auth/signin', {title: 'User Signin', err: 'Signin Unsuccessful! Try again!'})
     })
}

const auth_get = (req, res) => {
    req.session.currentUser = null;
    res.render('auth/signin', {title: 'User Signin'})
}

const auth_logout = (req, res) => {
    req.session.currentUser = null;
    res.render('auth/signin', {title: 'User Signin'})
}

module.exports = {
    auth_get,
    auth_post,
    auth_logout
}