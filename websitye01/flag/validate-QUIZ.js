function validate()
{
	var result=0;
	var error="";

	//check if the name field is written
	if(document.forms[0].UserInfo.value=="")
	{
		error+="the field name is required \n";
		document.getElementById("UserInfo").style.backgroundColor="yellow";
}
//if the name is written
else{
	document.getElementById("UserInfo").style.backgroundColor="white";
	var name=document.forms[0].UserInfo.value;
}
//----------------------------------------
//checking quetion one
if(document.forms[0].Q1.value==""){
	error+="select an answer to Q1: \n";
	document.getElementById("Q1").style.backgroundColor="pink";

}
else{
		document.getElementById("Q1").style.backgroundColor="white";
		if(document.forms[0].Q1.value=="c")
			result++;
}
//checking Q2
var tick=0;
if(document.forms[0].Q2a.checked==false)
	tick++;
if(document.forms[0].Q2b.checked==false)
	tick++;
if(document.forms[0].Q2c.checked==false)
	tick++;
if(document.forms[0].Q2d.checked==false)
	tick++;
if(tick>2){
	error+-"Choose only two options: \n ";
	document.getElementById("Q2").style.backgroundColor="yellow";
}
else{
	//if the answer is added 
	document.getElementById("Q2").style.backgroundColor="white";
	var node_list=document.forms[0].element;
	for(var i=0;i<node_list.length;i++){

		//make a list for element
		var node=node_list[i];
		if(node.getAttribute('type')=='checkbox')
		{
			if(node_list[i].checked==true);{
			
				var answer2=new Array(node_list[i].id);
}
			
		}

	}
if(document.forms[0].Q2a.checked==true)
	result++;
if(document.forms[0].Q2b.checked==true)
	result++;
if(document.forms[0].Q2c.checked==true)
	result=result=-0.5;
if(document.forms[0].Q2d.checked==true)
		result=result=-0.5;


}



//---------------------------------------
document.forms[0].thisScore.value=result;
if(error=="")
{
	alert('your Score :'+result+'the answer and scores will be sent to serves');
	return true;
}
else 
{
	alert(error);
	return false;
}
}
