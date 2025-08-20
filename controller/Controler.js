
let Task = []



function viewList(req, res){
    res.render("index", {Task})
}


function AddTask(req, res){
    const newTask = req.body.task;
  if (newTask) {
    Task.push(newTask);
  }
  res.redirect('/');
}


function deleteTask(req, res){
    const id = req.params.id
    Task.splice(id,1)
    res.redirect("/")
}

function update(req, res){
    const id = req.params.id
    res.render('update', {id})
}
function updateTak(req, res){
    const update = req.body.updatetask
    Task.push(update)
    res.redirect("/")
}

export default {
    viewList,
    AddTask,
    deleteTask,
    update,
    updateTak
}