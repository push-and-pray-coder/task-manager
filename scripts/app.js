//URL for server
const API ="https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks"

function saveTask(){
    //1. Get values from DOM
    const title = $("#txtTitle").val();
    const desc = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();

    //2. Create an Object using our Class (Model)
    const taskToSave = new Task(title, desc, color, date, status, budget);
    console.log(taskToSave);

    //3. Send to server
    $.ajax({
        type: "POST", //HTTP Method: Create
        url: API,
        data: JSON.stringify(taskToSave),
        contentType: "application/json",
        success: function(created){
            console.log(created);
            displayTask(created);
        },
        error: function(err){console.log(err);}

    });
}

function updateTask(){
    $.ajax(
    {
        type: "PUT", //HTTP Method: Modify, update
        url: "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks/4",
        data: JSON.stringify(
            {
            title: "Hello this is the put method",
            budget: 159
            }
        ),
        contentType:"application/json",
        success:function(response){
            console.log(response);
        },
        error:function(err){
            console.log (err)
        }
    });
}

function displayTask(task){
    console.log("displayTask Called");
    let syntax = `
    <div class="task" id="${task.id}" style="border-color:${task.color}">
        <div class="info">
            <h4>${task.title}</h4>
            <p>${task.desc}</p>
        </div>
        <label class="status">${task.status}</label>
        <div class="date-budget">
            <label>${task.date}</label>
            <label>${task.budget}</label>
        </div>
        <button class="btn-delete">🗑️</button>
    </div>
    `;

    $(".list").append(syntax);
}

function loadTask(){
    $.ajax({
        type:"GET",
        url: API,
        dataType: "json",
        success: function (data){
            console.log(data);
            $(".list").empty(); //remove all child elements of .list
            for (let i=0; i<data.length;i++){
                displayTask(data[i]);
            } 
        },
        error: function(err){
            console.log(err);
        }
    });
}

function deleteTask(){
    // 1. Context: 'this" is the specific button that was clicked 
    let btn = $(this);

    // 2. Find the parent div with the class task
    let taskElement = btn.parents(".task");

    // 3. Extraction: get the ID that we save in the HTML
    let id = taskElement.attr("id");

    console.log("The requesting id is ", id);

    $.ajax(
        {
            type: "DELETE",
            url: API + "/" + id, //target the specific task
            success: function(){
                //Success, we can remove the element
                taskElement.fadeOut(500, function(){
                    $(this).remove(); //Remove from  the DOM
                })
            }, 
            error: function (err) {
                console.log(err);
            }
        }
        );
}



function init(){
    console.log ("Hello World");
    loadTask();
    $("#btnSave").click(saveTask);
    //Old method
    //$(".btn-delete").click(deleteTask) 
    //New method (Even delegation or dynamic pages)
    //On click inside ".list", if target is "btn=delete" run deleteTask
    //run deleteTask function
    $(".list").on("click",".btn-delete", deleteTask);
}

window.onload = init;