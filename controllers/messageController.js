const Message = require('../models/messages');

const message_index = (req, res) => {
    Message.find().sort({createdAt: -1})
      .then((result) => {
        res.render('/message/board', {title: "Message Board", messages: result})
      })
      .catch((err) => {
        console.log(err)
      });
};

const message_details = (req, res) => {
    const id = req.params.id;
    Message.findById(id)
      .then((result) => {
        res.render('/message/details')
      })
      .catche((err) => {
        res.statusCode(404).render('404', {title: "Message not found"})
      });
}

const message_create_post = (req, res) => {
    const message = new Message({
        threadid: req.session.currentThread,
        author: req.session.currentUser != null ? req.session.currentUser.username : req.body.author,
        content: req.body.content
    });

    message.save()
      .then((result) => {
        res.redirect(`threads/${req.session.currentThread._id}`)
      })
      .catch((err) => {
        console.log(err)
      });
}

const message_delete = (req, res) => {
    const id = req.params.id;

    Message.findByIdAndDelete(id).
      then((result) => {
        res.json({redirect: `/threads/${req.session.currentThread._id}`})
      })
      .catch((err) => {
        console.log(err)
      });
}

module.exports = {
    message_index,
    message_details,
    message_create_post,
    message_delete
}