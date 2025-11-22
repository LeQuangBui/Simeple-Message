const Thread = require('../models/threads');
const Message = require('../models/messages');

const thread_index = (req, res) => {
    Thread.find().sort({createdAt: -1})
      .then((result) => {
        res.render('threads/index', {title: "Thread Index", threads: result})
      })
      .catch((err) => {
        console.log(err)
      });
};

const thread_details = (req, res) => {
    const id = req.params.id;
    Thread.findById(id)
      .then((result) => {
        req.session.currentThread = result;
        Message.find({threadid: result._id}).sort({createdAt: 1})
          .then((messages) => {
            res.render('threads/details', {title: "thread Details", thread: result, messages})
          })
          .catch((err) => {
            console.log((err))
          });
      })
      .catch((err) => {
        res.status(404).render('404', {title: "thread not found"})
      });
}

const thread_create_get = (req, res) => {
    res.render('threads/create', {title: 'Create a new Thread'})
}

const thread_create_post = (req, res) => {
    const thread = new Thread(req.body);

    thread.save()
      .then((result) => {
        req.session.currentThread = result;
        res.redirect(`/threads/${result._id}`)
      })
      .catch((err) => {
        console.log(err)
      });
}

const thread_delete = (req, res) => {
    const id = req.params.id;

    Thread.findByIdAndDelete(id).
      then((result) => {
        res.json({redirect: '/threads'})
      })
      .catch((err) => {
        console.log(err)
      });
}

module.exports = {
    thread_index,
    thread_details,
    thread_create_get,
    thread_create_post,
    thread_delete
}