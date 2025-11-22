const User = require('../models/users');

const user_index = (req, res) => {
    User.find().sort({createdAt: -1})
      .then((result) => {
        res.render('users/index', {title: "User Index", users: result})
      })
      .catch((err) => {
        console.log(err)
      });
};

const user_details = (req, res) => {
    const id = req.params.id;

    User.findById(id)
      .then((result) => {
        res.render('users/details', {title: 'User Profile', user: result})
      })
      .catch((err) => {
        res.statusCode(404).render('404', {title: "user not found"})
      });
}

const user_create_post = (req, res) => {
    const user = new User(req.body);
    
    User.findOne({username: user.username})
     .then((result) => {
        if (result != null) {res.render('users/signup', {title: "User Signup", err: "Username already existed! Please choose another"});}
        else {
              user.save()
              .then((result) => {
                req.session.currentUser = result;
                res.redirect('/threads');
              })
              .catch((err) => {
                console.log(err)
              });
        }
     })
     .catch((err) => {
        req.session.currentUser = null;
        res.render('users/signup', {title: 'User Signin', error: 'Signin Unsuccessful! Try again!'})
     })
}

const user_create_get = (req, res) => {
    req.session.currentUser = null;
    res.render('users/signup', {title: "User Signup"});
}

const user_edit_get = (req, res) => {
    res.render('users/edit', {title: "User Edit"});
}

const user_edit_put = (req, res) => {
    const {username, bio, password} = req.body;
    const update = {username, bio};
    if (password && password.trim() !== '') update.password = password;

    User.findByIdAndUpdate(req.session.currentUser._id, update, { new: true })
      .then((result) => {
        req.session.currentUser = result;
        res.redirect(`/users/${result._id}`)
      })
      .catch((err) => {
        console.log(err);
      });
}

user_avatar_post = (req, res) => {
  const avatar = `/avatar/${req.session.currentUser._id}.jpg`;

  User.findByIdAndUpdate(req.session.currentUser._id,{ avatar },{ new: true })
    .then((result) => {
      req.session.currentUser = result;
      res.redirect(`/users/${result._id}`);
    })
    .catch((err) => {
      console.log(err);
    });
};


const user_delete = (req, res) => {
    User.findByIdAndDelete(req.session.currentUser._id).
      then((result) => {
        req.session.destroy();
        res.json({redirect: '/users/signup'})
      })
      .catch((err) => {
        console.log(err)
      });
} 

module.exports = {
    user_index,
    user_details,
    user_create_post,
    user_create_get,
    user_edit_get,
    user_edit_put,
    user_avatar_post,
    user_delete
}