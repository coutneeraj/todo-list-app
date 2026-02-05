

function addtask(){
    const value=document.getElementById("textbox").value;
    if(value==""){
        alert("Cant add anything ");
    }else{
        let taskdiv=document.createElement("div");
        taskdiv.className="task";


        let text=document.createElement("span");
        text.innerText=value;
        ///////////////////////////////////////////////
        let done=document.createElement("button");
        done.innerText="✔️";

        done.onclick=function(){
            deletetask(taskdiv);
        }
        /////////////////////////////////////////////
        let remove=document.createElement("button");
        remove.innerText="🗑️";
        remove.onclick=function(){
            deletetask(taskdiv)
        }

        taskdiv.append(done);
        taskdiv.append(remove);
        taskdiv.append(text);
        document.querySelector(".todo-box").append(taskdiv);
    }
}

function deletetask(taskdiv){
    taskdiv.remove();
}